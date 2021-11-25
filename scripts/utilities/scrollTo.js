/**
 * Smooth scrolls to an element based on provided selector
 *
 * @param {number} selector - The CSS selector to target the element
 */
export default (selector) => {
  const header = document.querySelector('.site-header');
  const headerOffset = header.offsetHeight;
  const element = document.querySelector(selector);
  const elementPosition = element.offsetTop;
  const offsetPosition = elementPosition - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
};
