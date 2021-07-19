/**
 * Script loader
 *
 * @param {string} source - Script source
 * @param {object} options - Script options
 * @returns {Promise} Load promise
 */
export default (source, options = {}) => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  Object.entries(options).forEach(([key, value]) => { script[key] = value; });
  script.onerror = reject;
  script.onload = resolve;
  script.src = source;
  document.head.appendChild(script);
});
