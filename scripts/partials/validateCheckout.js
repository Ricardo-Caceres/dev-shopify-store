import Bugsnag from '@bugsnag/js';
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
    alert('The selected delivery window has expired');

    Bugsnag.notify(new Error('Checkout Validation Failed, Window Expired'), (bugsnagEvent) => {
      bugsnagEvent.severity = 'warning';
      bugsnagEvent.addMetadata('checkout', {
        checkout: window.theme.checkout,
      });
    });

    window.location.href = customCheckoutUrl;
    return;
  }

  if (fulfillmentType === 'local'
    && window.sessionStorage.getItem('last_tip_checkout') !== window.Shopify.Checkout.token) {
    const requestTip = new CustomEvent('request-tip');
    document.dispatchEvent(requestTip);

    Bugsnag.notify(new Error('Checkout Validation Failed, No tip selected'), (bugsnagEvent) => {
      bugsnagEvent.severity = 'warning';
      bugsnagEvent.addMetadata('checkout', {
        checkout: window.theme.checkout,
        last_checkout: window.sessionStorage.getItem('last_tip_checkout'),
      });
    });

    return;
  }

  // Check if there are any products out of stock
  checkStoreInventory(storeId, lineItems).then((problems) => {
    if (problems.length) {
      // eslint-disable-next-line no-alert
      alert('There are products out of stock');

      Bugsnag.notify(new Error('Checkout Validation Failed, Items Out of stock'), (bugsnagEvent) => {
        bugsnagEvent.severity = 'warning';
        bugsnagEvent.addMetadata('checkout', {
          checkout: window.theme.checkout,
        });
      });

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
    alert('Failed to validate product inventory');
  });
};

export default validateCheckout;
