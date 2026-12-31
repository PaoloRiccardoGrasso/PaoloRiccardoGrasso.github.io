(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reveal = () => root.classList.remove('page-enter', 'page-leaving');
  if (root.classList.contains('page-enter')) {
    if (reduced.matches) reveal();
    else requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(reveal, 250)));
  }
  window.addEventListener('pageshow', event => { if (event.persisted) reveal(); });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith('.html') || reduced.matches) return;
    event.preventDefault();
    root.classList.add('page-leaving');
    setTimeout(() => { location.href = url.href; }, 220);
    setTimeout(reveal, 2500);
  });
})();
