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

export function initBlog() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const postItems = document.querySelectorAll('[data-category]');
  const dialog = document.querySelector('[data-article-dialog]');
  const dialogTitle = document.querySelector('[data-dialog-title]');
  const dialogMeta = document.querySelector('[data-dialog-meta]');
  const dialogBody = document.querySelector('[data-dialog-body]');
  const closeBtn = document.querySelector('[data-dialog-close]');

  if (filterButtons.length && postItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });

        postItems.forEach((item) => {
          const match = selected === 'all' || item.getAttribute('data-category') === selected;
          item.hidden = !match;
        });
      });
    });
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
