// Smooth scroll (Lenis), mobile menu and header state on scroll.
// The logic is ported from Webflow (_source/base.js), selectors are data attributes only (.claude/rules/scripts.md).
//
// Attributes:
//   data-header          — header; gets data-scrolled after scrolling > 20px
//   data-menu-toggle     — burger button (opens/closes the menu, stops/starts scrolling)
//   data-mobile-menu     — mobile menu container
//   data-menu-link       — menu links (a click closes the menu)
//   data-menu-close      — extra buttons that close the menu
//   data-lenis-stop / data-lenis-start — a click stops / starts scrolling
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
      // Inside a menu taller than the screen, scrolling isn't intercepted
      prevent: (node) => {
        if (!(node instanceof HTMLElement)) return false;
        const shouldPrevent = mobileMenu && mobileMenu.scrollHeight > window.innerHeight;
        return Boolean(shouldPrevent && node.closest('[data-mobile-menu]'));
      },
    });
  } catch {
    // Without Lenis the site works with normal scrolling
    lenis = null;
  }
}

function initMenu() {
  document.querySelectorAll('[data-lenis-stop]').forEach((el) => el.addEventListener('click', () => lenis?.stop()));
  document.querySelectorAll('[data-lenis-start]').forEach((el) => el.addEventListener('click', () => lenis?.start()));

  const toggleBtn = document.querySelector('[data-menu-toggle]');
  if (!toggleBtn) return;

  const isOpen = () => toggleBtn.getAttribute('aria-expanded') === 'true';

  // Opening/closing the menu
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

  // A click on a menu link closes it
  document
    .querySelectorAll('[data-mobile-menu] [data-menu-link]')
    .forEach((link) => link.addEventListener('click', close));
  // Extra close buttons
  document.querySelectorAll('[data-menu-close]').forEach((btn) => btn.addEventListener('click', close));
  // Rotating the phone to landscape closes the menu
  window.matchMedia('(orientation: landscape)').addEventListener('change', (e) => {
    if (e.matches) close();
  });
}

export function initLenisMenu() {
  initHeaderState();
  initLenis();
  initMenu();
}
