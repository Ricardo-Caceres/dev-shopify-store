((theme, $) => {

  const cartUrl = '/cart';
  const customCheckoutUrl = '/pages/checkout';

  try {
    window.sessionStorage.removeItem('checkout_redirect')
  } catch (e) {
  }

  const isPickup = theme.checkout.attributes.fulfillment_type === 'in_store_pickup';

  const requiredAttributes = [
    'fulfillment_type',
    'store_id',
    '_user_location',
    'window_id',
    'window_start_time',
    'window_end_time',
    'window_expiration',
  ];
  const verifyAttributes = (keys) =>
    theme.checkout
    && theme.checkout.attributes
    && keys.every(key => key in theme.checkout.attributes
  );

  if (!theme.checkout || !theme.checkout.line_items.length || !verifyAttributes(['store_id', '_user_location'])) {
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
    'h3': [
      ['Shipping address', 'Pickup address'],
    ],
    '.os-step__title': [
      ['Your pickup is confirmed', 'Your pickup is confirmed'],
    ],
  };
  const updatePickupText = function() {
    Object.keys(textUpdates).forEach(selector => {
      document.querySelectorAll(selector).forEach(element => {
        textUpdates[selector].forEach(args => {
          element.textContent = element.textContent.replace(...args);
        });
      });
    })
  }

  const displayTotals = function() {
    $('[data-order-summary-section="payment-lines"]').clone().appendTo('.sidebar__content');
  }

  const updateBillingForm = function() {
    $('#checkout_different_billing_address_true').click();
    $('[data-same-billing-address]').remove();
    $('[data-different-billing-address]').hide();
  }

  const updateStepContent = function() {
    const thankYouMsg = `
      <p class="thank-you__message">
        Gracias por comprar en MeatMe. Recibirá un correo electrónico de confirmación con su número de pedido en breve.
      </p>
    `

    $('.fulfillment-summary-wrapper').insertAfter('.content-box:first-child');
    $('[data-step="thank-you"] .step__footer').replaceWith($('[data-step="thank-you"] ~ .step__footer'));
    $(thankYouMsg).insertAfter('.section__header.os-header');

    if (document.querySelector('.subscriber-confirmed')) {
      $('.subscriber-confirmed').insertAfter('.section__header.os-header');
    }
  };

  const updateMap = function() {
    const store = JSON.parse(theme.checkout.attributes.store.replace(/&quot;/g,'"'));
    document.querySelectorAll('[data-google-maps]').forEach(mapElement => {
      let mapMarkerData = JSON.parse(mapElement.dataset.googleMapsMarker);
      if (!Array.isArray(mapMarkerData)) {
        return;
      }
      mapMarkerData = mapMarkerData.map(function (data) {
        if (data.type === 'shipping') {
          data.title = 'Dirección de Entrega';
          data.label = `Meat Me - ${store.name}`;
          data.position.lat = store.location.latitude;
          data.position.lng = store.location.longitude;
        }
        return data;
      });
      mapElement.dataset.googleMapsMarker = JSON.stringify(mapMarkerData);
    });
  };

  if (Shopify.Checkout) {
    $(document).on('page:load page:change', function () {
      if (isPickup) {
        updatePickupText();
      }
      if (Shopify.Checkout.page === 'show') {
        switch(Shopify.Checkout.step) {
          case 'contact_information':
          case 'shipping_method':
            window.location.href = customCheckoutUrl;
            break;
          case 'payment_method':
            if (!verifyAttributes(requiredAttributes)) {
              window.location.href = customCheckoutUrl;
            }
            displayTotals();
            updateLinks();
            if (isPickup) {
              updateBillingForm();
            }
            break;
        }
      } else if (Shopify.Checkout.page === 'thank_you' || Shopify.Checkout.isOrderStatusPage) {
        if (theme.checkout.order_status != 'Canceled') {
          updateStepContent();
          if (isPickup) {
            updateMap();
          }
        }
      }
    });
  }

})(window.theme, jQuery);
