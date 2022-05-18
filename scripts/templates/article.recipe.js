import { tns } from 'tiny-slider/src/tiny-slider';
import ScrollReveal from 'scrollreveal';

import '../../styles/templates/article.recipe.scss';

ScrollReveal().reveal('.js-scroll-reveal', {
  scale: 1,
  duration: 1500,
  viewFactor: 0.25,
  distance: '40px',
});

document.querySelectorAll('.js-product-slider').forEach((element) => {
  const gallery = element.closest('.product-gallery');
  const arrows = document.createElement('div');
  const dots = document.createElement('div');

  // Create slider arrows
  arrows.setAttribute('class', 'slider__arrows');
  arrows.innerHTML = `
    <button class="slider__arrow slider__arrow--prev" type="button">
      <svg width="1024" height="1024" viewBox="0 0 1024 1024">
        <path d="M649.92 827.52l-314.88-307.2 331.52-323.84 22.4 23.040-308.16 300.8 291.52 284.16-22.4 23.040z"></path>
      </svg>
    </button>
    <button class="slider__arrow slider__arrow--next" type="button">
      <svg width="1024" height="1024" viewBox="0 0 1024 1024">
        <path d="M374.080 196.48l314.88 307.2-331.52 323.84-22.4-23.040 308.16-300.8-291.52-284.16 22.4-23.040z"></path>
      </svg>
    </button>
  `;
  gallery.appendChild(arrows);

  // Create slider dots
  dots.setAttribute('class', 'slider__dots');
  for (let i = 0; i < element.childElementCount; i += 1) {
    dots.innerHTML += '<button class="slider__dot" type="button"></button>';
  }
  gallery.appendChild(dots);

  const settings = {
    autoplay: false,
    autoplayButtonOutput: false,
    autoplayHoverPause: true,
    container: element,
    controls: true,
    controlsContainer: arrows,
    edgePadding: 10,
    gutter: 10,
    items: 1,
    loop: true,
    nav: true,
    navContainer: dots,
    responsive: {
      996: {
        edgePadding: 0,
        gutter: 0,
      },
    },
  };

  tns(settings);
});

document.querySelectorAll('.js-serving-toggle').forEach((container) => {
  const triggers = container.querySelectorAll('.js-serving-trigger');
  const toggles = container.querySelectorAll('.js-serving-element');

  triggers.forEach((trigger) => {
    trigger.addEventListener('change', () => {
      toggles.forEach((element) => {
        element.innerHTML = element.dataset[`serving-${trigger.value}`];
      });
    });
  });
});
