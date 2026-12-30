// Keep checkout reachable between the first and final offers on small screens.
(() => {
  function setup(root) {
    root.querySelectorAll('.dkc-dock[hidden]').forEach(dock => {
      if (dock.dataset.ready || !window.IntersectionObserver || !dock.querySelector('a')) return;
      const page = dock.closest('.dkc');
      const first = page.querySelector('.dkc-hero .dkc-buy');
      const last = page.querySelector('.dkc-close');
      const refresh = () => {
        dock.hidden = first.getBoundingClientRect().bottom > 0 ||
          last.getBoundingClientRect().top < window.innerHeight;
      };
      const observer = new IntersectionObserver(refresh);
      observer.observe(first);
      observer.observe(last);
      dock.dataset.ready = 'true';
      page.addEventListener('shopify:section:unload', () => observer.disconnect());
    });
  }
  setup(document);
  document.addEventListener('shopify:section:load', event => setup(event.target));
})();

// Cards stay fully visible when scripts, motion or IntersectionObserver are off.
(() => {
  if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('djk-no-motion')) return;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('dkc-enter');
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.dkc-reviews figure, .dkc-paths > div').forEach(card => reveal.observe(card));
})();
