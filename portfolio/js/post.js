import { BLOG_POSTS } from './data.js';
import { getLang, initI18n, t } from './i18n.js';

let viPostsPromise = null;
function loadViPosts() {
  if (!viPostsPromise) {
    viPostsPromise = import('./data-vi.js').then((mod) => mod.BLOG_POSTS_VI);
  }
  return viPostsPromise;
}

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

function appendFormattedText(parent, text) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|(?<!\w)_[^_]+_(?!\w))/g;
  const parts = text.split(tokenRegex);
  parts.forEach((part) => {
    if (!part) return;
    if (part.startsWith('**') && part.endsWith('**')) {
      const strong = createEl('strong');
      appendFormattedText(strong, part.slice(2, -2));
      parent.append(strong);
    } else if (part.startsWith('`') && part.endsWith('`')) {
      parent.append(createEl('code', '', part.slice(1, -1)));
    } else if (
      (part.startsWith('*') && part.endsWith('*')) ||
      (part.startsWith('_') && part.endsWith('_'))
    ) {
      parent.append(createEl('em', '', part.slice(1, -1)));
    } else {
      parent.append(document.createTextNode(part));
    }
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

function renderDiagramViewer(container, post) {
  if (post.intro) {
    const intro = createEl('p', 'diagram-intro');
    appendFormattedText(intro, post.intro);
    container.append(intro);
  }

  const shell = createEl('div', 'pdf-viewer-shell');

  const toolbar = createEl('div', 'pdf-toolbar');
  toolbar.append(createEl('span', 'pdf-filename', post.fileName));

  const iframe = createEl('iframe', 'diagram-frame');
  iframe.src = post.diagramUrl;
  iframe.title = post.title;
  iframe.loading = 'eager';

  shell.append(toolbar, iframe);
  container.append(shell);
}

function renderStructuredArticle(container, post) {
  const content = createEl('div', 'article-content');

  if (post.metaCard?.length) {
    const card = createEl('div', 'article-meta-card');
    post.metaCard.forEach((line) => {
      const p = createEl('p');
      appendFormattedText(p, line);
      card.append(p);
    });
    content.append(card);
  }

  post.sections?.forEach((section) => {
    const secEl = createEl('section', 'article-section');
    if (section.heading) {
      secEl.append(createEl('h2', 'article-h2', section.heading));
    }

    section.blocks?.forEach((block) => {
      if (block.type === 'h3') {
        secEl.append(createEl('h3', 'article-h3', block.text));
      } else if (block.type === 'p') {
        const p = createEl('p', 'article-p');
        appendFormattedText(p, block.text);
        secEl.append(p);
      } else if (block.type === 'note') {
        const note = createEl('p', 'article-note');
        appendFormattedText(note, block.text);
        secEl.append(note);
      } else if (block.type === 'ul' || block.type === 'ol') {
        const listEl = createEl(
          block.type === 'ol' ? 'ol' : 'ul',
          `article-list article-list--${block.type}`
        );
        block.items?.forEach((item) => {
          const li = createEl('li');
          if (typeof item === 'string') {
            appendFormattedText(li, item);
          } else {
            appendFormattedText(li, item.text);
            if (item.subItems?.length) {
              const subList = createEl('ul', 'article-sublist');
              item.subItems.forEach((sub) => {
                const subLi = createEl('li');
                appendFormattedText(subLi, sub);
                subList.append(subLi);
              });
              li.append(subList);
            }
          }
          listEl.append(li);
        });
        secEl.append(listEl);
      } else if (block.type === 'table') {
        const wrap = createEl('div', 'article-table-wrap');
        const table = createEl('table', 'article-table');
        const thead = createEl('thead');
        const headRow = createEl('tr');
        block.headers?.forEach((h) => {
          const th = createEl('th');
          appendFormattedText(th, h);
          headRow.append(th);
        });
        thead.append(headRow);
        const tbody = createEl('tbody');
        block.rows?.forEach((row) => {
          const tr = createEl('tr');
          row.forEach((cell) => {
            const td = createEl('td');
            appendFormattedText(td, cell);
            tr.append(td);
          });
          tbody.append(tr);
        });
        table.append(thead, tbody);
        wrap.append(table);
        secEl.append(wrap);
      } else if (block.type === 'image') {
        const figure = createEl('figure', 'article-figure');
        const img = createEl('img', 'article-img');
        img.src = block.src;
        img.alt = block.alt || '';
        img.loading = 'lazy';
        figure.append(img);
        if (block.caption) {
          figure.append(createEl('figcaption', 'article-figcaption', block.caption));
        }
        secEl.append(figure);
      } else if (block.type === 'callout') {
        const box = createEl('blockquote', 'article-callout');
        if (block.title) {
          const titleP = createEl('p');
          appendFormattedText(titleP, block.title);
          box.append(titleP);
        }
        block.paragraphs?.forEach((text) => {
          const p = createEl('p');
          appendFormattedText(p, text);
          box.append(p);
        });
        if (block.items?.length) {
          const ul = createEl('ul', 'article-list article-list--ul');
          block.items.forEach((item) => {
            const li = createEl('li');
            appendFormattedText(li, item);
            ul.append(li);
          });
          box.append(ul);
        }
        secEl.append(box);
      } else if (block.type === 'code') {
        const pre = createEl('pre', 'article-pre');
        const code = createEl('code', '', block.content);
        pre.append(code);
        secEl.append(pre);
      }
    });

    content.append(secEl);
  });

  container.append(content);
}

async function renderArticle() {
  const lang = getLang();
  const postsMap = lang === 'vi' ? await loadViPosts() : BLOG_POSTS;
  const params = new URLSearchParams(window.location.search);
  const keys = Object.keys(postsMap);
  const slug = params.get('slug');
  const post = (slug && postsMap[slug]) || postsMap[keys[0]];

  document.title = `${post.title} — ${t('brand', lang)}`;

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
    if (post.sections) {
      renderStructuredArticle(bodyEl, post);
    }
    if (post.pdfUrl) {
      if (post.sections) {
        const pdfSection = createEl('section', 'article-section');
        pdfSection.append(createEl('h2', 'article-h2', post.pdfHeading || t('post_pdf_fallback', lang)));
        renderPdfViewer(pdfSection, post);
        bodyEl.append(pdfSection);
      } else {
        renderPdfViewer(bodyEl, post);
      }
    } else if (post.diagramUrl) {
      renderDiagramViewer(bodyEl, post);
    }
  }

  if (navEl) {
    navEl.replaceChildren();
    const idx = keys.indexOf(post.slug);
    const prevKey = keys[idx - 1];
    const nextKey = keys[idx + 1];

    if (prevKey) {
      const prevLink = createEl('a', 'btn btn-secondary', `← ${postsMap[prevKey].title}`);
      prevLink.href = `./post.html?slug=${prevKey}`;
      navEl.append(prevLink);
    }
    if (nextKey) {
      const nextLink = createEl('a', 'btn btn-secondary', `${postsMap[nextKey].title} →`);
      nextLink.href = `./post.html?slug=${nextKey}`;
      navEl.append(nextLink);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initI18n();
  initNavigation();
  renderArticle();
  window.addEventListener('langchange', () => {
    renderArticle();
  });
});
