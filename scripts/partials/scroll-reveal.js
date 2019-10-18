/**
 * Scroll Reveal initialization
 *
 * Animate elements appearing on scroll.
 */

(() => {
  window.sr = ScrollReveal();
  sr.reveal('.js-scroll-reveal', {
    scale: 1,
    duration: 1500,
    viewFactor: 0.4,
    distance: '40px',
  });
})();
