((theme, $) => {

  const cartUrl = '/cart';
  const customCheckoutUrl = '/pages/checkout';
  const homepageUrl = '/';
  let checkoutValid = false;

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

  if (!theme.checkout || !verifyAttributes(['_user_location'])) {
    window.location.href = cartUrl;
  } else if (!theme.checkout.line_items.length) {
    window.location.href = homepageUrl;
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
  };

  const getItemPrice = function(item) {
    return Number(item.properties._display_price || item.final_price);
  }

  const updatePaymentMethodTotal = function() {
    const subtotal = theme.checkout.line_items.reduce((sum, item) => sum + getItemPrice(item) * item.quantity, 0);
    const total = theme.checkout.total_price - theme.checkout.line_items_subtotal_price + subtotal;
    const formattedTotal = theme.utils.toMoney(total, { cents: true });

    document.querySelectorAll('.payment-method-list__item__amount').forEach(el => el.innerText = formattedTotal);
  }

  const updateStepContent = function() {
    $('.fulfillment-summary-wrapper').insertAfter('.content-box:first-child');
    $('[data-step="thank-you"] .step__footer').replaceWith($('[data-step="thank-you"] ~ .step__footer'));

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
          data.title = 'Dirección de Recolección';
          data.label = `Meat Me - ${store.name}`;
          data.position.lat = store.location.latitude;
          data.position.lng = store.location.longitude;
        }
        return data;
      });
      mapElement.dataset.googleMapsMarker = JSON.stringify(mapMarkerData);
    });
  };

  const validateWindow = (event) => {
    if (checkoutValid) {
      return;
    }

    event.preventDefault();

    const expiration = theme.checkout.attributes.window_expiration;

    // Check if the window has expired
    if ((new Date(parseInt(expiration, 10) * 1000)).getTime() < Date.now()) {
      alert('La ventana de recogida que ha seleccionado ha expirado!');

      window.location.href = customCheckoutUrl;
      return;
    }

    checkoutValid = true;

    if (event.currentTarget) {
      event.currentTarget.click();
    } else {
      document.getElementById('continue_button').click();
    }
  }

  if (Shopify.Checkout) {
    $(document).on('page:load page:change', function () {
      const continueBtn = document.getElementById('continue_button');
      if (continueBtn) continueBtn.addEventListener('click', validateWindow);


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
          updatePaymentMethodTotal();
          if (isPickup) {
            updateMap();
          }
        }
      }
    });
  }

})(window.theme, jQuery);
