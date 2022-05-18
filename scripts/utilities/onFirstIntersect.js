import intersectionObserverLoader from './polyfills/intersectionObserver';

/**
 * Detects when an element first becomes visible
 *
 * @param {Element} element - Element to observe
 * @param {object} options - Intersection observer options
 * @returns {Promise.<Element>} Promise that resolves when the element intersects
 * @example onFirstIntersect(document.querySelector('#below-the-fold'))
 * @example onFirstIntersect(document.querySelector('#below-the-fold'), { rootMargin: '50px 0px' })
 */
export default (element, options = {}) => new Promise((resolve) => {
  intersectionObserverLoader.then((PolyfilledIntersectionObserver) => {
    const observer = new PolyfilledIntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        resolve(entry.target);
        observer.unobserve(entry.target);
      });
    }, options);
    observer.observe(element);
  });
});
