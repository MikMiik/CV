import { CASE_STUDIES } from './data.js';

function createElement(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent) el.textContent = textContent;
  return el;
}

function renderCaseStudy(dialogBody, item) {
  dialogBody.replaceChildren();

  const problemBlock = createElement('div', 'dialog-block');
  problemBlock.append(
    createElement('span', 'dialog-block-title', 'Overview'),
    createElement('p', 'prose', item.problem)
  );

  const archBlock = createElement('div', 'dialog-block');
  archBlock.append(createElement('span', 'dialog-block-title', 'Architecture'));
  const flow = createElement('div', 'flow-steps');
  item.architecture.forEach((step, index) => {
    flow.append(createElement('span', 'flow-step', step));
    if (index < item.architecture.length - 1) {
      flow.append(createElement('span', 'flow-arrow', '→'));
    }
  });
  archBlock.append(flow);

  const solutionBlock = createElement('div', 'dialog-block');
  solutionBlock.append(createElement('span', 'dialog-block-title', 'Key Highlights'));
  const list = createElement('ul', 'dialog-list');
  item.solutions.forEach((text) => {
    list.append(createElement('li', '', text));
  });
  solutionBlock.append(list);

  const linksBlock = createElement('div', 'card-links');
  item.links.forEach((link) => {
    const a = createElement('a', 'text-link', link.label);
    a.href = link.href;
    if (link.href.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    linksBlock.append(a);
  });

  dialogBody.append(problemBlock, archBlock, solutionBlock, linksBlock);
}

function renderPaginationControls(container, currentPage, totalPages, onPageChange) {
  if (!container) return;
  container.replaceChildren();

  if (totalPages <= 1) {
    container.hidden = true;
    return;
  }

  container.hidden = false;

  const prevBtn = createElement('button', 'page-btn', '← Prev');
  prevBtn.type = 'button';
  prevBtn.disabled = currentPage <= 1;
  prevBtn.addEventListener('click', () => onPageChange(currentPage - 1));
  container.append(prevBtn);

  for (let page = 1; page <= totalPages; page += 1) {
    const numBtn = createElement('button', 'page-btn', String(page));
    numBtn.type = 'button';
    if (page === currentPage) {
      numBtn.setAttribute('aria-current', 'page');
    }
    numBtn.addEventListener('click', () => onPageChange(page));
    container.append(numBtn);
  }

  const nextBtn = createElement('button', 'page-btn', 'Next →');
  nextBtn.type = 'button';
  nextBtn.disabled = currentPage >= totalPages;
  nextBtn.addEventListener('click', () => onPageChange(currentPage + 1));
  container.append(nextBtn);
}

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initProjectPagination() {
  const projectCards = Array.from(document.querySelectorAll('[data-project-card]'));
  const paginationEl = document.querySelector('[data-projects-pagination]');
  if (!projectCards.length || !paginationEl) return;

  const pageSize = 3;
  let currentPage = 1;
  const totalPages = Math.ceil(projectCards.length / pageSize);

  const render = () => {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    projectCards.forEach((card, index) => {
      card.hidden = index < start || index >= end;
    });
    renderPaginationControls(paginationEl, currentPage, totalPages, (nextPage) => {
      currentPage = nextPage;
      render();
      scrollToSection('projects');
    });
  };

  render();
}

export function initBlog() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const postItems = Array.from(document.querySelectorAll('[data-category]'));
  const blogPaginationEl = document.querySelector('[data-blog-pagination]');
  const dialog = document.querySelector('[data-article-dialog]');
  const dialogTitle = document.querySelector('[data-dialog-title]');
  const dialogMeta = document.querySelector('[data-dialog-meta]');
  const dialogBody = document.querySelector('[data-dialog-body]');
  const closeBtn = document.querySelector('[data-dialog-close]');

  initProjectPagination();

  if (postItems.length) {
    const pageSize = 3;
    let activeFilter = 'all';
    let currentPage = 1;

    const renderPosts = () => {
      const matched = postItems.filter((item) => {
        if (activeFilter === 'all') return true;
        const cats = (item.getAttribute('data-category') || '').split(/\s+/);
        return cats.includes(activeFilter);
      });
      const totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
      if (currentPage > totalPages) currentPage = 1;

      const start = (currentPage - 1) * pageSize;
      const end = start + pageSize;
      const visibleSet = new Set(matched.slice(start, end));

      postItems.forEach((item) => {
        item.hidden = !visibleSet.has(item);
      });

      renderPaginationControls(blogPaginationEl, currentPage, totalPages, (nextPage) => {
        currentPage = nextPage;
        renderPosts();
        scrollToSection('blog');
      });
    };

    if (filterButtons.length) {
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.getAttribute('data-filter') || 'all';
          currentPage = 1;

          filterButtons.forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });

          renderPosts();
        });
      });
    }

    renderPosts();
  }

  if (dialog && dialogTitle && dialogMeta && dialogBody) {
    document.querySelectorAll('[data-case-open]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const id = trigger.getAttribute('data-case-open');
        const item = CASE_STUDIES[id];
        if (!item) return;

        dialogMeta.textContent = item.meta;
        dialogTitle.textContent = item.title;
        renderCaseStudy(dialogBody, item);
        dialog.showModal();
      });
    });

    closeBtn?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }
}
