/* Scale the fixed-format slide canvas as a whole to preserve line breaks. */
(() => {
  const fit = () => document.documentElement.style.setProperty('--deck-scale', Math.min(innerWidth / 1920, innerHeight / 1080));
  fit();
  addEventListener('resize', fit);
  window.lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
  document.querySelectorAll('[data-key]').forEach(button => {
    button.addEventListener('click', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: button.dataset.key, bubbles: true })));
  });
  document.querySelector('.presentation-controls').addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
  });
  let idle;
  document.addEventListener('pointermove', () => {
    document.body.classList.add('controls-visible');
    clearTimeout(idle);
    idle = setTimeout(() => document.body.classList.remove('controls-visible'), 1600);
  });
  let touchStart;
  const deck = document.querySelector('.deck');
  deck.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  deck.addEventListener('touchend', event => {
    if (!touchStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: dx < 0 ? 'ArrowRight' : 'ArrowLeft', bubbles: true }));
    }
    touchStart = null;
  }, { passive: true });
})();
