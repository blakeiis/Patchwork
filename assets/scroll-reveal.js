const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('scroll-reveal-ready');

  const revealSelector = 'h1, h2, h3, h4, p, img, .button, .price';
  const staggerStepMs = 90;
  const maxStaggeredItems = 5;

  document.querySelectorAll('main#MainContent > .shopify-section').forEach((section) => {
    const children = section.querySelectorAll(revealSelector);

    if (children.length === 0) {
      section.classList.add('reveal-item');
      return;
    }

    children.forEach((el, index) => {
      el.classList.add('reveal-item');
      const delay = Math.min(index, maxStaggeredItems) * staggerStepMs;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
  );

  document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el));
}
