/**
 * Map line item properties for the Storefront API
 *
 * @param {object} properties - Line item properties
 * @returns {Array} Custom attributes
 */
const mapProperties = (properties) => Object.entries(properties)
  .map(([key, value]) => ({ key, value: String(value) }));

/**
 * Map line items for the Storefront API
 *
 * @param {Array} items - Line items to map
 * @returns {Array} Mapped line items
 */
export default (items) => items.map((item) => ({
  customAttributes: mapProperties(item.properties),
  quantity: item.quantity,
  variantId: item.variant_id,
}));
