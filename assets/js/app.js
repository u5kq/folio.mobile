(() => {
  const search = document.getElementById('plan-search');
  const filters = document.getElementById('plan-filters');
  const cards = [...document.querySelectorAll('.plan-card')];
  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.main-nav');
  let active = 'all';
  const groups = ['major','major','major','major','online','online','online','mvno'];
  cards.forEach((card,i) => card.dataset.group = groups[i] || 'other');
  function updatePlans(){
    const q = (search?.value || '').trim().toLowerCase();
    cards.forEach(card => {
      const matchText = card.textContent.toLowerCase().includes(q);
      const matchGroup = active === 'all' || card.dataset.group === active;
      card.hidden = !(matchText && matchGroup);
    });
  }
  search?.addEventListener('input', updatePlans);
  filters?.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    active = btn.dataset.filter;
    filters.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === btn));
    updatePlans();
  });
  toggle?.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'メニューを閉じる' : 'メニューを開く');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
})();