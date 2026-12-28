const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.copy-discord').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = 'Discord copiado: ' + value;
    } catch {
      toast.textContent = value;
    }
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
  });
});

const tabList = document.querySelector('.site-tabs');
if (tabList) {
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[data-view-panel]'));
  const hashAliases = { inicio: 'presentacion', evidencias: 'pruebas' };
  const viewHashes = { presentacion: 'presentacion', experiencia: 'experiencia', habilidades: 'habilidades', pruebas: 'evidencias', contacto: 'contacto' };

  function viewFromHash() {
    const hash = window.location.hash.slice(1).toLowerCase();
    const view = hashAliases[hash] || hash;
    return tabs.some((tab) => tab.dataset.viewTarget === view) ? view : 'presentacion';
  }

  function showView(view, options = {}) {
    const selectedTab = tabs.find((tab) => tab.dataset.viewTarget === view);
    if (!selectedTab) return;

    tabs.forEach((tab) => {
      const selected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.viewPanel !== view;
    });

    if (options.updateHistory) {
      const nextHash = '#' + viewHashes[view];
      if (window.location.hash !== nextHash) {
        window.history.pushState({ view }, '', nextHash);
      }
    }
    if (options.focusTab) selectedTab.focus();
    if (options.scrollToTop && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      showView(tab.dataset.viewTarget, { updateHistory: true, scrollToTop: true });
    });
  });

  tabList.addEventListener('keydown', (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;

    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    showView(tabs[nextIndex].dataset.viewTarget, { updateHistory: true, focusTab: true, scrollToTop: true });
  });

  document.querySelectorAll('[data-open-view]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const view = link.dataset.openView;
      if (!tabs.some((tab) => tab.dataset.viewTarget === view)) return;
      event.preventDefault();
      showView(view, { updateHistory: true, scrollToTop: true });
    });
  });

  window.addEventListener('popstate', () => {
    showView(viewFromHash());
  });

  showView(viewFromHash());
}
