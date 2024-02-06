/* eslint-disable no-underscore-dangle */
/* eslint-disable camelcase */
import validateCheckout from './validateCheckout';
import { load } from '../utilities/vue';
import CheckoutTipping from '../instances/CheckoutTipping';
import CartRepository from '../objects/Cart/Repository';

const { theme, Checkout = {}, Shopify } = window;
const $ = Checkout.jQuery;

const cartUrl = '/cart';
const customCheckoutUrl = '/pages/checkout';

try {
  window.sessionStorage.removeItem('checkout_redirect');
} catch (error) {
  window.console.warn(error);
}

const isMembership = theme.checkout.attributes.is_membership_checkout;
const isPaymentUpdatePage = theme.checkout.is_payment_update_page;
const isPickup = !isMembership && theme.checkout.attributes.fulfillment_type === 'in_store_pickup';
const isLocal = !isMembership && theme.checkout.attributes.window_fulfillment_type === 'local';

const requiredAttributes = [
  'fulfillment_type',
  'store_id',
  'user_location',
  'window_id',
  'window_start_time',
  'window_end_time',
  'window_expiration',
];

const verifyAttributes = (keys) => (
  theme.checkout
  && theme.checkout.attributes
  && keys.every((key) => key in theme.checkout.attributes)
);

if ((!theme.checkout || !theme.checkout.line_items.length) && !isPaymentUpdatePage) {
  window.location.href = cartUrl;
}

const updateLinkUrl = (query, url) => {
  document.querySelectorAll(query).forEach((element) => {
    element.href = url;
  });
};

const updateLinks = () => {
  updateLinkUrl('[href*="?step=contact_information"]', customCheckoutUrl);
  updateLinkUrl('[href*="?step=shipping_method"]', `${customCheckoutUrl}?step=1`);
};

const textUpdates = {
  '.review-block__label': [
    ['Ship to', 'Pick up at'],
  ],
  h3: [
    ['Shipping address', 'Pickup address'],
  ],
  '.os-step__title': [
    ['Your pickup is confirmed', 'Your pickup is confirmed'],
  ],
};
const updatePickupText = () => {
  Object.keys(textUpdates).forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      textUpdates[selector].forEach((args) => {
        element.textContent = element.textContent.replace(...args);
      });
    });
  });
};

const displayTotals = () => {
  $('[data-order-summary-section="payment-lines"]').clone().appendTo('.sidebar__content');
};

const updateBillingForm = () => {
  $('#checkout_different_billing_address_true').click();
  $('[data-same-billing-address]').remove();
  $('[data-different-billing-address]').hide();
};

const updateStepContent = () => {
  $('.fulfillment-summary-wrapper').insertAfter('.content-box:first-child');
  $('[data-step="thank-you"] .step__footer').replaceWith($('[data-step="thank-you"] ~ .step__footer'));
};

const updatePaymentSubmit = () => {
  const continueButton = document.getElementById('continue_button');

  if (!continueButton) {
    return;
  }

  continueButton.addEventListener('click', validateCheckout);
};

const clearSessionStorage = () => {
  const prefix = 'checkout_data_';
  const storage = window.sessionStorage;
  Object.keys(storage).filter((key) => key.indexOf(prefix) === 0).forEach((key) => {
    storage.removeItem(key);
  });
};

const updateMap = () => {
  const store = theme.stores[theme.checkout.attributes.store_id];
  document.querySelectorAll('[data-google-maps]').forEach((mapElement) => {
    let mapMarkerData = JSON.parse(mapElement.dataset.googleMapsMarker);
    if (!Array.isArray(mapMarkerData)) {
      return;
    }
    mapMarkerData = mapMarkerData.map((data) => {
      if (data.type === 'shipping') {
        data.title = 'Pickup address';
        data.label = `Wild Fork - ${store.name}`;
        data.position.lat = store.location.latitude;
        data.position.lng = store.location.longitude;
      }
      return data;
    });
    mapElement.dataset.googleMapsMarker = JSON.stringify(mapMarkerData);
  });
};

const loadTipping = () => {
  const tippingForm = document.querySelector('[data-tip-amount]');

  if (!tippingForm) {
    return;
  }

  const tippingTemplate = document.querySelector('[data-vue="checkout-tipping-template"]').cloneNode(true);
  tippingTemplate.dataset.vue = 'checkout-tipping';

  tippingForm.parentNode.insertBefore(tippingTemplate, tippingForm);

  load({
    'checkout-tipping': () => Promise.resolve(CheckoutTipping),
  });
};

if (Shopify.Checkout) {
  const boxes = document.getElementsByClassName('radio__label__primary content-box__emphasis');
  if (boxes[0] !== undefined) {
    boxes[0].innerHTML = 'TARJETA DE CRÉDITO Y DÉBITO';
  }

  $(document).on('page:load page:change', () => {
    const isThankYouPage = Shopify.Checkout.page === 'thank_you';
    const isShowPage = Shopify.Checkout.page === 'show';
    const isPaymentStep = Shopify.Checkout.step === 'payment_method';
    const isUpdatePage = Shopify.Checkout.page === 'update';
    const { isOrderStatusPage } = Shopify.Checkout;

    if (isPickup) {
      updatePickupText();
    }

    if ((isShowPage || isUpdatePage) && isPaymentStep) {
      if (
        theme.checkout.attributes.fulfillment_type === 'delivery'
        || theme.checkout.attributes.fulfillment_type === 'in_store_pickup'
      ) {
        const sessionItem = window.sessionStorage.getItem('itemCategories');
        const categories = JSON.parse(sessionItem);
        const itemCategory3 = categories?.map((item) => item.item_category3) || [];
        const itemCategory4 = categories?.map((item) => item.item_category4) || [];
        // eslint-disable-next-line max-len
        const themeOrigin = theme.checkout.line_items.reduce((acc, item) => acc + (item.properties._price * item.quantity), 0) + theme.checkout.shipping_price;
        const toNumber = (themeOrigin / 100).toFixed(2);

        const lineItems = theme.checkout.line_items.map((item, i) => {
          const prices = (item.properties._price / 100).toFixed(2);
          return {
            item_id: item.sku,
            item_name: item.product.title,
            item_brand: 'Wildfork',
            item_category: item.product.type,
            item_category2: item.product.tags[2].replace('class_', '') || undefined,
            item_category3: undefined,
            item_category4: undefined,
            item_category5: undefined,
            avg_rating: itemCategory3[i] || undefined,
            reviews_count: itemCategory4[i] || undefined,
            item_variant: `${item.product.net_weight}KG`,
            price: prices,
            quantity: `${item.quantity}`,
            item_list_id: undefined,
            item_list_name: undefined,
            index: undefined,
            discount: undefined,
            location_id: undefined,
            promotion_id: undefined,
            promotion_name: undefined,
            creative_name: undefined,
            creative_slot: undefined,
            is_in_stock: 'yes',
            cms_id: `${item.variant_id}`,
            cms_product_id: `${item.product_id}`,
            cms_full_id: `${item.variant_id}`,
          };
        });

        window.dataLayer.push({
          event: 'add_shipping_info_wf',
          shipping_method: theme.checkout.attributes.fulfillment_type,
          ecommerce: {
            currency: 'MXN',
            value: toNumber,
            items: lineItems,
          },
        });
      }

      if (theme.customer.default_address !== null) {
        if (theme.customer.default_address.address1 !== undefined
          && theme.customer.default_address.zip === undefined) {
          theme.location.reload();
        }
      }

      updateLinks();
      updatePaymentSubmit();
      if (isLocal) loadTipping();
      if (isPickup) updateBillingForm();
      if (isMembership) {
        const checkoutURL = new URL(window.location.href);
        const contactInfoPage = `${checkoutURL.origin}${checkoutURL.pathname}?step=contact_information`;

        // Set valid backwards navigation links on membership payment page
        document.querySelectorAll('.review-block .link--small').forEach((link) => {
          link.href = contactInfoPage;
        });
        document.querySelector('.step__footer__previous-link').href = contactInfoPage;

        CartRepository.getMinimalCartData().then((cartData) => {
          try {
            sessionStorage.setItem('persisted_cart', JSON.stringify(cartData));
          } catch (error) {
            window.console.warn('Could not persist cart.');
          }
        });
      }
    }

    if (isShowPage && (!isMembership && !isPaymentUpdatePage)) {
      switch (Shopify.Checkout.step) {
        case 'contact_information':
        case 'shipping_method':
          window.location.href = customCheckoutUrl;
          break;
        case 'payment_method':
          if (!verifyAttributes(requiredAttributes)) {
            window.location.href = customCheckoutUrl;
          }
          displayTotals();
          break;
        default:
          break;
      }
    } else if (isThankYouPage || isOrderStatusPage) {
      if (theme.checkout.order_status !== 'Canceled') {
        clearSessionStorage();
        updateStepContent();
        if (isPickup) updateMap();
        if (isMembership) {
          let cartData;
          try {
            cartData = JSON.parse(sessionStorage.getItem('persisted_cart'));
          } catch (error) {
            window.console.warn('Could not parse cart data.');
          }
          if (cartData) {
            CartRepository.restoreCart(cartData).then(() => {
              sessionStorage.removeItem('persisted_cart');
            });
          }
        }
      }
    }
  });
}
