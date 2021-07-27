import axios from 'axios';
import Factory from '../../Factory';
import LineItemAttributes from '../../LineItem/Attributes/WildFork';
import VariantAttributes from '../../Variant/Attributes/Default';
import VariantInventory from '../../Variant/Providers/Inventory';

/** @constant {string} cartUrl - Base cart URL */
const { cartUrl } = window.theme.routes;
const { settings } = window.theme;

const lineItemFactory = new Factory(LineItemAttributes);
const variantFactory = new Factory(VariantAttributes, [VariantInventory]);

/**
 * Create line item objects
 *
 * @param {object[]} itemsData - Line item data
 * @returns {object[]} - Line items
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
  .filter((item) => item.handle !== settings.subscription_product)
  .reduce((sum, {
    final_line_price: finalLinePrice,
  }) => sum + finalLinePrice, 0);

/**
 * Cart data provider
 *
 * @returns {Promise} Cart data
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
