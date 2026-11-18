import { getScrollTop, getScrollEventTarget, scrollTo } from '@theme/scroll-container';

const THRESHOLD = 400;

function init() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  function onScroll() {
    btn.hidden = getScrollTop() <= THRESHOLD;
  }

  btn.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: 'smooth' });
  });

  getScrollEventTarget().addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
