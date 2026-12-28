/* Optional visibility helper. No dependencies; safe to omit. */
(() => {
  const stages = document.querySelectorAll('.leonfx-stage');
  if (!('IntersectionObserver' in window) || !stages.length) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.dataset.visible = entry.isIntersecting ? 'true' : 'false';
      entry.target.style.visibility = entry.isIntersecting ? 'visible' : 'hidden';
    }
  }, { rootMargin: '80px' });
  stages.forEach(stage => observer.observe(stage));
})();
