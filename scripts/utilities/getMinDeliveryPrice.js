/**
 * Returns the minimum cart price required for the customer's order to be eligible for delivery,
 * based on the prices set in the theme customizer and on the zip code selected by the customer.
 *
 * @param {object} settings - Theme settings containing the minimum delivery prices for all cases
 * @param {object} store - Customer's store object, which changes based on the chosen zip code
 * @returns {number} The minimum cart price required for delivery eligibility
 * @example Say we've set the following minimum prices in the Customizer:
 *    - local delivery price: $45.00
 *    - ground delivery price: $65.00
 *    - air delivery price: $75.00
 *  Customer enters zip code qualifying for local delivery:
 *    getMinDeliveryPrice(settings, store); => returns 4500
 *  Customer enters zip code qualifying for air delivery:
 *    getMinDeliveryPrice(settings, store); => returns 7500
 */
export default (settings, store) => {
  if (!store) return 0; // Handles case where customer's zip code is not serviced

  let minPrice = settings.min_order_local;

  if (store.delivery_type === 'ground') {
    minPrice = settings.min_order_ground;
  } else if (store.delivery_type === 'air') {
    minPrice = settings.min_order_air;
  }

  return minPrice;
};
