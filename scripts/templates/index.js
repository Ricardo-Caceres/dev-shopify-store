import '../utilities/webpack-path';
import debounce from 'lodash/debounce';
import onFirstIntersect from '../utilities/onFirstIntersect';
import { load } from '../utilities/vue';

import '../../styles/templates/critical.index.scss';
import '../../styles/templates/index.scss';

load({
  featuredCollection: (element) => onFirstIntersect(element)
    .then(() => import(/* webpackChunkName: "featuredCollection" */ '../instances/FeaturedCollectionSection'))
    .then((module) => module.default),
  testimonials: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "testimonials" */ '../instances/TestimonialsSection'))
    .then((module) => module.default),
  slideshow: (element) => onFirstIntersect(element, { rootMargin: '300px 0px' })
    .then(() => import(/* webpackChunkName: "slideshow" */ '../instances/SlideshowSection'))
    .then((module) => module.default),
  featuredSuggestions: (element) => onFirstIntersect(element)
    .then(() => import(/* webpackChunkName: "featuredSuggestions" */ '../instances/FeaturedSuggestions'))
    .then((module) => module.default),
});

if (document.querySelector('.js-rellax')) {
  import(/* webpackChunkName: "rellax" */ 'rellax')
    .then(({ default: Rellax }) => Rellax('.js-rellax', {
      speed: 2.5,
      center: true,
    }));
}

if (document.querySelector('.js-scroll-reveal')) {
  import(/* webpackChunkName: "scrollreveal" */ 'scrollreveal')
    .then(({ default: ScrollReveal }) => ScrollReveal().reveal('.js-scroll-reveal', {
      scale: 1,
      duration: 1500,
      viewFactor: 0.25,
      distance: '40px',
    }));
}

/**
 * Menu Shop_by Category scroll behavior
 */
function initCategoryNav() {
  // container
  const containerMenu = document.querySelector('.shop-by');
  const itemsContainer = document.querySelector('.shop-by__links');
  const totalItems = document.getElementsByClassName('shop-by__link').length;

  // arrows
  const leftPaddle = document.querySelector('.slider__arrow--prev.slider__arrow--shop_by');
  const rightPaddle = document.querySelector('.slider__arrow--next.slider__arrow--shop_by');

  const item = document.querySelector('.shop-by__link');

  // get wrapper width
  const getMenuWrapperSize = () => containerMenu.offsetWidth;
  let menuWrapperSize = getMenuWrapperSize();

  // get menu container size
  const getMenuContainerSize = () => itemsContainer.offsetWidth;
  let menuContainerSize = getMenuContainerSize();

  // get some relevant size for the paddle triggering point
  const getPaddleSize = () => parseInt(menuContainerSize / totalItems, 10);
  let paddleSize = getPaddleSize();

  // get item full size
  const getItemSize = () => {
    const marginRight = parseInt(window.getComputedStyle(item).marginRight, 10);
    return paddleSize + marginRight;
  };
  let itemSize = getItemSize();

  // get how much have we scrolled to the left
  const getMenuPosition = () => containerMenu.scrollLeft;

  // the wrapper is responsive
  window.addEventListener('resize', debounce(() => {
    menuWrapperSize = getMenuWrapperSize();
    paddleSize = getPaddleSize();
    menuContainerSize = getMenuContainerSize();
    itemSize = getItemSize();
  }, 500));

  // controls menu scrolling to show/hide arrows
  containerMenu.addEventListener('scroll', debounce(() => {
    // get how much have we scrolled so far
    const menuPosition = getMenuPosition();

    // Get visible container position
    const actualPosition = menuPosition + menuWrapperSize;
    const diffContainer = menuContainerSize - menuWrapperSize;
    const diffMobile = diffContainer + itemSize;

    // show & hide the paddles
    // depending on scroll position
    if (menuPosition < paddleSize) {
      // show only right paddle
      leftPaddle.setAttribute('disabled', true);
      rightPaddle.removeAttribute('disabled');
    } else if (actualPosition < menuContainerSize) {
      // show both paddles
      rightPaddle.removeAttribute('disabled');
      if (menuPosition >= paddleSize) {
        leftPaddle.removeAttribute('disabled');
      } else {
        leftPaddle.setAttribute('disabled', true);
      }
    } else if (menuPosition >= diffContainer) {
      // show only left paddle
      if (menuWrapperSize > 720 || (menuWrapperSize <= 720 && menuPosition > diffMobile)) {
        rightPaddle.setAttribute('disabled', true);
        leftPaddle.removeAttribute('disabled');
      }
    }
  }, 100));

  // scroll to left
  rightPaddle.addEventListener('click', () => {
    const step = getMenuPosition() + itemSize + paddleSize;
    containerMenu.scroll({
      left: step,
      behavior: 'smooth',
    });
  });

  // scroll to right
  leftPaddle.addEventListener('click', () => {
    const step = getMenuPosition() - (itemSize + paddleSize);
    containerMenu.scroll({
      left: step,
      behavior: 'smooth',
    });
  });
}

initCategoryNav();
