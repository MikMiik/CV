import { BLOG_POSTS } from './data.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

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
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

function renderPdfViewer(container, post) {
  const shell = createEl('div', 'pdf-viewer-shell');

  const toolbar = createEl('div', 'pdf-toolbar');
  toolbar.append(createEl('span', 'pdf-filename', post.fileName));

  const iframe = createEl('iframe', 'pdf-frame');
  iframe.src = `${post.pdfUrl}#view=FitH`;
  iframe.title = post.title;
  iframe.loading = 'eager';

  shell.append(toolbar, iframe);
  container.append(shell);
}

function renderArticle() {
  const params = new URLSearchParams(window.location.search);
  const keys = Object.keys(BLOG_POSTS);
  const slug = params.get('slug');
  const post = (slug && BLOG_POSTS[slug]) || BLOG_POSTS[keys[0]];

  document.title = `${post.title} — Pham Van Minh`;

  const metaEl = document.querySelector('[data-article-meta]');
  const titleEl = document.querySelector('[data-article-title]');
  const tagsEl = document.querySelector('[data-article-tags]');
  const bodyEl = document.querySelector('[data-article-body]');
  const navEl = document.querySelector('[data-article-nav]');

  if (metaEl) metaEl.textContent = `${post.category} · ${post.date}`;
  if (titleEl) titleEl.textContent = post.title;

  if (tagsEl) {
    tagsEl.replaceChildren();
    post.tags?.forEach((tag) => {
      tagsEl.append(createEl('li', 'tag', tag));
    });
  }

  if (bodyEl) {
    bodyEl.replaceChildren();
    if (post.pdfUrl) {
      renderPdfViewer(bodyEl, post);
    }
  }

  if (navEl) {
    navEl.replaceChildren();
    const idx = keys.indexOf(post.slug);
    const prevKey = keys[idx - 1];
    const nextKey = keys[idx + 1];

    if (prevKey) {
      const prevLink = createEl('a', 'btn btn-secondary', `← ${BLOG_POSTS[prevKey].title}`);
      prevLink.href = `./post.html?slug=${prevKey}`;
      navEl.append(prevLink);
    }
    if (nextKey) {
      const nextLink = createEl('a', 'btn btn-secondary', `${BLOG_POSTS[nextKey].title} →`);
      nextLink.href = `./post.html?slug=${nextKey}`;
      navEl.append(nextLink);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderArticle();
});
