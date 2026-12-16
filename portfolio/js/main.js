import { initBlog } from './blog.js';
import { initI18n } from './i18n.js';

function initNavigation() {
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const navList = document.querySelector('[data-nav-list]');

  if (!toggleBtn || !navList) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    navList.setAttribute('data-open', String(isOpen));
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  navList.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initNavigation();
  initBlog();
});
