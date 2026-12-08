// Плавний скрол (Lenis), мобільне меню та стан шапки при скролі.
// Логіка перенесена з Webflow (_source/base.js), селектори — лише data-атрибути (.claude/rules/scripts.md).
//
// Атрибути:
//   data-header          — шапка; при скролі > 20px отримує data-scrolled
//   data-menu-toggle     — кнопка-гамбургер (відкриває/закриває меню, зупиняє/запускає скрол)
//   data-mobile-menu     — контейнер мобільного меню
//   data-menu-link       — посилання в меню (клік закриває меню)
//   data-menu-close      — додаткові кнопки, що закривають меню
//   data-lenis-stop / data-lenis-start — клік зупиняє / запускає скрол
import Lenis from 'lenis';

/** @type {Lenis | null} */
export let lenis = null;

function initHeaderState() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const update = () => header.toggleAttribute('data-scrolled', window.scrollY > 20);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initLenis() {
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  try {
    lenis = new Lenis({
      autoRaf: true,
      // Усередині меню, вищого за екран, скрол не перехоплюємо
      prevent: (node) => {
        if (!(node instanceof HTMLElement)) return false;
        const shouldPrevent = mobileMenu && mobileMenu.scrollHeight > window.innerHeight;
        return Boolean(shouldPrevent && node.closest('[data-mobile-menu]'));
      },
    });
  } catch {
    // Без Lenis сайт працює зі звичайним скролом
    lenis = null;
  }
}

function initMenu() {
  document.querySelectorAll('[data-lenis-stop]').forEach((el) => el.addEventListener('click', () => lenis?.stop()));
  document.querySelectorAll('[data-lenis-start]').forEach((el) => el.addEventListener('click', () => lenis?.start()));

  const toggleBtn = document.querySelector('[data-menu-toggle]');
  if (!toggleBtn) return;

  const isOpen = () => toggleBtn.getAttribute('aria-expanded') === 'true';

  // Відкриття/закриття меню
  toggleBtn.addEventListener('click', () => {
    const open = !isOpen();
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.classList.toggle('stop-scroll', open);
    document.documentElement.toggleAttribute('data-menu-open', open);
    open ? lenis?.stop() : lenis?.start();
  });

  const close = () => {
    if (isOpen()) toggleBtn.click();
  };

  // Клік по посиланню в меню закриває його
  document
    .querySelectorAll('[data-mobile-menu] [data-menu-link]')
    .forEach((link) => link.addEventListener('click', close));
  // Додаткові кнопки закриття
  document.querySelectorAll('[data-menu-close]').forEach((btn) => btn.addEventListener('click', close));
  // При повороті телефону в landscape меню закривається
  window.matchMedia('(orientation: landscape)').addEventListener('change', (e) => {
    if (e.matches) close();
  });
}

export function initLenisMenu() {
  initHeaderState();
  initLenis();
  initMenu();
}
