import InventoryRepository from '../objects/Inventory/Repository';
import { shiftTime } from '../utilities/shiftTime';

const { checkStoreInventory } = InventoryRepository;

const customCheckoutUrl = '/pages/checkout';
let checkoutValid = false;

/**
 * Intercept a click event and validate checkout.
 * Used on the checkout's payment page to
 * validate before completing the order.
 *
 * @param {Event} event - Click event
 */
const validateCheckout = (event) => {
  // Don't revalidate if we've already determined
  // that the checkout is ok
  if (checkoutValid) {
    return;
  }

  event.preventDefault();

  const {
    theme: {
      checkout: {
        attributes: {
          window_fulfillment_type: fulfillmentType,
          window_expiration: expiration,
          store_id: storeId,
        },
        line_items: lineItems,
      },
    },
  } = window;

  const shippingAddress = sessionStorage.getItem('checkout_data_shippingAddress');
  let originTimezone = 'America/Mexico_City';

  if (shippingAddress) {
    ({ originTimezone } = JSON.parse(shippingAddress));
  }

  const expirationTime = new Date(parseInt(expiration, 10) * 1000).getTime();
  const currentTime = shiftTime(Date.now(), originTimezone).getTime();

  // Check if the window has expired
  if (currentTime > expirationTime) {
    // eslint-disable-next-line no-alert
    alert('La ventana de entrega seleccionada ha expirado');
    window.location.href = customCheckoutUrl;
    return;
  }

  if (fulfillmentType === 'local'
    && window.sessionStorage.getItem('last_tip_checkout') !== window.Shopify.Checkout.token) {
    const requestTip = new CustomEvent('request-tip');
    document.dispatchEvent(requestTip);

    return;
  }

  // Check if there are any products out of stock
  checkStoreInventory(storeId, lineItems).then((problems) => {
    if (problems.length) {
      // eslint-disable-next-line no-alert
      alert('Hay productos agotados');

      window.location.href = customCheckoutUrl;
      return;
    }
    // If there aren't any issues, resume the
    // click event to submit the payment form
    checkoutValid = true;

    if (event.currentTarget) {
      event.currentTarget.click();
    } else {
      document.getElementById('continue_button').click();
    }
  }, () => {
    // eslint-disable-next-line no-alert
    alert('No se pudo validar el inventario de productos');
  });
};

export default validateCheckout;
