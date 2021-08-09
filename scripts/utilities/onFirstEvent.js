/**
 * Detects when an event is first called on an element
 *
 * @param {Element} element - Element to observe
 * @param {string} event - Intersection observer options
 * @returns {Promise.<Element>} Promise that resolves when the event is triggered
 */
export default (element, event) => new Promise((resolve) => {
  const listener = () => {
    resolve(event.target);
    element.removeEventListener(event, listener, true);
  };
  element.addEventListener(event, listener, true);
});
