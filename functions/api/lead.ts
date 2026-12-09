// Cloudflare Pages Function: POST /api/lead — receives the site's lead forms and sends them by email via Resend.
// Settings (Cloudflare → the Pages project → Settings → Variables and Secrets; locally — .dev.vars):
//   RESEND_API_KEY  — secret, Resend API key (resend.com → API Keys)
//   LEAD_EMAIL_TO   — where submissions go (without a verified domain in Resend: only the Resend account email)
//   LEAD_EMAIL_FROM — sender; default "FJELL <onboarding@resend.dev>" (works without a domain)
// Spam protection: a honeypot field, a minimum fill time and a simple per-IP rate limit.
// Responses: 200 { ok: true } | 400 invalid | 429 too many attempts | 500 sending failed.

interface Env {
  RESEND_API_KEY?: string;
  LEAD_EMAIL_TO?: string;
  LEAD_EMAIL_FROM?: string;
}

interface Context {
  request: Request;
  env: Env;
}

/** Form names → human titles for the email subject */
const FORM_TITLES: Record<string, string> = {
  cta: 'Форма внизу сторінки',
  'request-popup': 'Попап «Залишити заявку»',
};

/** Fields in the order they appear in the email */
const FIELDS: [name: string, label: string][] = [
  ['name', 'Ім’я'],
  ['phone', 'Телефон'],
  ['email', 'Email'],
  ['format', 'Формат'],
  ['message', 'Коментар'],
];

const MIN_FILL_MS = 3000; // faster than this — a bot
const RATE_LIMIT = 5; // submissions per IP …
const RATE_WINDOW_MS = 60_000; // … per minute

// Best-effort limit: lives in the memory of one Cloudflare isolate, so it is not global, but it stops a bot
// hammering the form from one address. A strict limit needs KV or Cloudflare's rate limiting rules.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/**
 * The page the form was sent from: the "page" field (full address with UTM tags), else the Referer.
 * Only addresses of this site are accepted, so a bot can't put a foreign link into the email.
 */
function pageAddress(value: string, request: Request): string {
  const host = new URL(request.url).host;
  for (const candidate of [value, request.headers.get('Referer') ?? '']) {
    try {
      const url = new URL(candidate);
      if (url.host === host && /^https?:$/.test(url.protocol)) {
        // The #anchor is the last menu section visited, not where the form is — drop it, keep the UTM tags
        url.hash = '';
        return url.href.slice(0, 500);
      }
    } catch {
      // not a URL — try the next source
    }
  }
  return '';
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }
  const field = (name: string) =>
    String(data.get(name) ?? '')
      .trim()
      .slice(0, 2000);

  // Honeypot filled or the form sent too fast: answer "ok" so the bot doesn't retry, but send nothing
  const started = Number(field('started'));
  if (field('website') || !started || Date.now() - started < MIN_FILL_MS) return json({ ok: true });

  if (isRateLimited(request.headers.get('CF-Connecting-IP') ?? 'unknown')) {
    return json({ ok: false, error: 'rate' }, 429);
  }

  // The same required fields as on the site (forms.js) — the browser check can be bypassed
  const email = field('email');
  if (!field('name') || !field('phone') || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  if (!env.RESEND_API_KEY || !env.LEAD_EMAIL_TO) {
    console.error('lead: RESEND_API_KEY or LEAD_EMAIL_TO is not set');
    return json({ ok: false, error: 'config' }, 500);
  }

  const formName = field('form-name');
  const source = FORM_TITLES[formName] ?? formName ?? 'Сайт';
  const rows = FIELDS.filter(([name]) => field(name)).map(([name, label]) => [label, field(name)]);
  const page = pageAddress(field('page'), request);
  const preview = ['name', 'phone', 'email'].map(field).filter(Boolean).join(', ');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_EMAIL_FROM || 'FJELL <onboarding@resend.dev>',
      to: env.LEAD_EMAIL_TO.split(',').map((address) => address.trim()),
      reply_to: email,
      subject: `Нова заявка: ${field('name')} — ${source}`,
      text: [...rows.map(([label, value]) => `${label}: ${value}`), '', `Звідки: ${source}`, page && `Сторінка: ${page}`].join('\n'),
      // Hidden first line: the inbox preview shows it instead of the table cells glued together
      html: `<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(preview)}</div><table cellpadding="6">${rows
        .map(([label, value]) => `<tr><td><b>${escapeHtml(label)}</b></td><td>${escapeHtml(value)}</td></tr>`)
        .join('')}</table><p>Звідки: ${escapeHtml(source)}${
        page ? `<br>Сторінка: <a href="${escapeHtml(page)}">${escapeHtml(page)}</a>` : ''
      }</p>`,
    }),
  });

  if (!response.ok) {
    console.error('lead: Resend error', response.status, await response.text());
    return json({ ok: false, error: 'send' }, 500);
  }
  return json({ ok: true });
}
