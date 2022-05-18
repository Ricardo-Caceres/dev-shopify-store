import axios from 'axios';

/**
 * Load a Shopify section
 *
 * @param {string} sectionId - Section ID
 * @param {string} baseUrl - Base URL, defaults to current URL
 * @param {object} params - Additional parameters
 * @returns {Promise.<string>} Promise to the section HTML code
 */
export const loadSectionHTML = (sectionId, baseUrl, params = {}) => axios.get(
  baseUrl || window.location.href,
  {
    params: { ...params, section_id: sectionId },
  },
);

/**
 * Find and replace a Shopify section
 * If the section does not exist, append to body
 *
 * @param {string} sectionId - Section ID
 * @param {string} htmlString - Section HTML code
 * @returns {Element} Injected section element
 */
export const injectSection = (sectionId, htmlString) => {
  const id = `shopify-section-${sectionId}`;
  const section = new DOMParser().parseFromString(htmlString, 'text/html').getElementById(id);
  const oldSection = document.getElementById(id);
  if (oldSection) {
    oldSection.parentNode.replaceChild(section, oldSection);
  } else {
    document.body.appendChild(section);
  }
  return section;
};

/**
 * Load and inject a Shopify section
 * If the section does not exist, append to body
 *
 * @param {string} sectionId - Section ID
 * @param {string} baseUrl - Base URL, defaults to current URL
 * @param {object} params - Additional parameters
 * @returns {Promise.<Element>} Promise to injected section element
 * @example loadShopifySection('section-id')
 * @example loadShopifySection('section-id', '/products/product-handle')
 * @example loadShopifySection('section-id', '/products/product-handle', { variant: 1234567890 })
 */
export default (sectionId, baseUrl, params) => loadSectionHTML(sectionId, baseUrl, params)
  .then((data) => injectSection(sectionId, data));
