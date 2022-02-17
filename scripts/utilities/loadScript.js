/**
 * Script loader
 *
 * @param {string} source - Script source
 * @param {object} options - Script options
 * @returns {Promise} Load promise
 * @example loadScript(`//third.party.com/script.js`)
 * @example loadScript(`//third.party.com/script.js`, { type: 'module' })
 */
export default (source, options = {}) => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  Object.entries(options).forEach(([key, value]) => { script[key] = value; });
  script.onerror = reject;
  script.onload = resolve;
  script.src = source;
  document.head.appendChild(script);
});
