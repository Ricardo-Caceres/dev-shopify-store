import axios from 'axios';
import lineItemFactory from '../../LineItem/Factory';
import variantFactory from '../../Variant/Factory';

/**
 * @constant {string} cartUrl - Base cart URL
 * @constant {string} subscriptionProductHandle - Subscription product handle
 */
const {
  routes: { cartUrl },
  settings: { subscriptionProducts },
} = window.theme;

/**
 * Create line item objects
 *
 * @param {object[]} itemsData - Line item data
 * @returns {Promise.<object[]>} - Promise to hydrated line item entities
 */

const createLineItems = (itemsData) => Promise.all(itemsData.map((itemData) => {
  if (itemData.properties !== null) {
    const { quantity, properties: { _price: displayPrice } } = itemData;
    if (displayPrice) {
      itemData.price = displayPrice;
      itemData.final_price = displayPrice;
      itemData.final_line_price = displayPrice * quantity;
    }
  } else {
    itemData.properties = {};
  }
  const lineItem = lineItemFactory.create(itemData);
  return variantFactory.load({}, { sku: lineItem.sku, product_set: lineItem.product_set })
    .then((variant) => lineItemFactory.load({ ...lineItem, variant }));
}));

const calculateSubtotal = (items) => items.reduce((sum, item) => sum + item.final_line_price, 0);

const calculateTotalForDelivery = (items) => items
  .filter((item) => !subscriptionProducts.includes(item.handle))
  .reduce((sum, {
    final_line_price: finalLinePrice,
  }) => sum + finalLinePrice, 0);

/**
 * Cart data provider
 *
 * @returns {Promise.<object>} Promise to cart data
 * @see {@link https://shopify.dev/docs/themes/ajax-api/reference/cart#get-cart-js|Shopify Cart API reference}
 */
export default () => Promise.all([
  axios.get(`${cartUrl}.js`),
  axios.get(`${cartUrl}?view=items-meta`),
]).then(([{ data: cartData }, { data: itemMetaData }]) => {
  const itemsData = cartData.items.map((item, index) => ({ ...item, ...itemMetaData[index] }));
  return createLineItems(itemsData).then((items) => ({
    ...cartData,
    items,
    items_subtotal_price: calculateSubtotal(items),
    total_for_delivery: calculateTotalForDelivery(items),
  }));
});
