document.documentElement.classList.add('js-enabled');
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  if (menuButton && nav) {
    const setMenuOpen = open => {
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
    };
    menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const searchInput = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('empty-projects');
  let activeFilter = 'all';
  const updateProjects = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const category = (card.dataset.category || '').split(/\s+/);
      const matchesCategory = activeFilter === 'all' || category.includes(activeFilter);
      const matchesSearch = (card.dataset.search || card.textContent.toLowerCase()).includes(query);
      card.hidden = !matchesCategory || !matchesSearch;
      if (!card.hidden) visible += 1;
    });
    if (count) count.textContent = visible + (visible === 1 ? ' project' : ' projects') + (visible === cards.length ? '' : ' of ' + cards.length);
    if (empty) empty.hidden = visible !== 0;
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    buttons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updateProjects();
  }));
  searchInput?.addEventListener('input', updateProjects);
  updateProjects();

  const copy = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.hidden = false;
    toast.textContent = message;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
  };
  copy?.addEventListener('click', async () => {
    const email = document.getElementById('email-address')?.textContent.trim();
    if (!email) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard.');
    } catch {
      showToast('Copy is unavailable. You can select the email address or open the email link.');
    }
  });
  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();
});
