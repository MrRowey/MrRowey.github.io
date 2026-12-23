(() => {
  'use strict';

  const buildToc = () => {
    const containers = document.querySelectorAll('#toc-content, #sidebar-toc-content');
    const headings = [...document.querySelectorAll('.post-content h2, .post-content h3, .post-content h4')];
    if (!containers.length || !headings.length) return;

    const list = document.createElement('ul');
    list.className = 'toc-list';
    headings.forEach((heading, index) => {
      const id = heading.id || `heading-${index}`;
      heading.id = id;
      const item = document.createElement('li');
      item.className = `toc-item toc-${heading.tagName.toLowerCase()}`;
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = `#${id}`;
      link.textContent = heading.textContent;
      item.appendChild(link);
      list.appendChild(item);
    });
    containers.forEach(container => {
      container.replaceChildren(list.cloneNode(true));
      container.parentElement.hidden = false;
    });
  };

  const bindCopyButtons = () => {
    document.querySelectorAll('.copy-link[data-copy-url]').forEach(button => {
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copyUrl);
          const original = [...button.childNodes].map(node => node.cloneNode(true));
          const icon = document.createElement('i');
          icon.className = 'fas fa-check';
          icon.setAttribute('aria-hidden', 'true');
          button.replaceChildren(icon);
          button.classList.add('copied');
          window.setTimeout(() => {
            button.replaceChildren(...original);
            button.classList.remove('copied');
          }, 2000);
        } catch (error) {
          console.warn('Unable to copy link', error);
        }
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    buildToc();
    bindCopyButtons();
  }, { once: true });
})();
