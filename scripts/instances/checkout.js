(function(theme) {

  const { checkout, settings } = theme;
  const url = new URL(window.location.href);
  const requestedStep = parseInt(url.searchParams.get('step'), 10) || 0;

  const data = {
    checkout: checkout,
    deliveryCost: checkout.customer ? settings.member_shipping_price : settings.shipping_price,
    inventoryProblems: [],
    inventoryPromise: null,
    inventoryDetails: {
      fulfillmentType: '',
      address: null,
    },
    showSummary: false,
    stepIndex: 0,
    steps: [
      {
        key: 'customer',
        header: 'Inicia sesión/Crea tu cuenta',
        footer: 'Inicia sesión/Crea tu cuenta',
        completed: Boolean(checkout.customer) || requestedStep > 0,
        disabled: Boolean(checkout.customer) && checkout.customer.has_account,
        action: null
      },
      {
        key: 'shipping',
        header: 'Tu pedido',
        footer: 'Envío',
        completed: Shopify.Checkout,
        disabled: !checkout.customer || Shopify.Checkout && (Shopify.Checkout.page === 'thank_you' || Shopify.Checkout.isOrderStatusPage),
        action: null
      },
      {
        key: 'payment',
        header: 'Pago',
        footer: 'Pago',
        completed: Shopify.Checkout && (Shopify.Checkout.page === 'thank_you' || Shopify.Checkout.isOrderStatusPage),
        disabled: !Shopify.Checkout || Shopify.Checkout.page === 'thank_you' || Shopify.Checkout.isOrderStatusPage,
        action: null
      }
    ],
  };

  const computed = {
    currentStep() {
      return this.steps[this.stepIndex];
    },
    previousStep() {
      return this.stepIndex - 1 >= 0 ? this.steps[this.stepIndex - 1] : null;
    },
    nextStep() {
      return this.stepIndex + 1 < this.steps.length ? this.steps[this.stepIndex + 1] : null;
    },
    currentStepComponent() {
      return this.currentStep && this.$options.components['checkout-' + this.currentStep.key] ? 'checkout-' + this.currentStep.key : false;
    },
    currentStepProperties() {
      let props = [];
      let sharedProps = [
        { customer: this.checkout.customer},
        { nextStep: this.nextStep }
      ];
      if (this.currentStep.key == 'shipping') {
        props = [
          { attributes: this.checkout.attributes },
          { initialStore: this.store },
          { lineItems: this.checkout.line_items },
          { minOrder: this.checkout.min_order },
          { shippingPrice: this.shippingPrice },
          { subtotalPrice: this.subtotalPrice },
        ];
      }
      return sharedProps.concat(props);
    },
    shippingPrice() {
      return this.deliveryCost;
    },
    discountsTotal() {
      return this.checkout.discounts_amount;
    },
    subtotalPrice() {
      return this.checkout.line_items.reduce((sum, item) => sum + this.getItemPrice(item) * item.quantity, 0);
    },
    totalPrice() {
      return (this.checkout.total_price - this.checkout.line_items_subtotal_price + this.subtotalPrice) - this.discountsTotal;
    },
    store() {
      return JSON.parse(this.checkout.attributes.store.replace(/&quot;/g,'"'));
    }
  };

  const watch = {
    stepIndex(step, oldStep) {
      if (oldStep === 2) {
        window.location.href = `/pages/checkout?step=${step}`;
      }
    }
  };

  const created = function() {
    this.stepIndex = this.steps.findIndex(step => !step.completed);
    this.$on('go-to-step', (step) => this.onChangeStep(step));

    const postalCode = document.querySelector('[data-address-field="zip"]');
    const postalCodeInput = document.querySelector('.field__input--zip');

    if (postalCode && postalCodeInput) {
      postalCode.classList.add('field--required');
      postalCodeInput.setAttribute('required', '');
    }
  };

  const methods = {
    onChangeStep(step) {
      let stepIndex = this.steps.findIndex(s => s.key === step);
      this.steps[stepIndex].action ? this.steps[stepIndex].action() : this.stepIndex = stepIndex;
    },
    checkInventory(address, fulfillmentType, promise) {
      const storeId = address.store.id;

      this.inventoryDetails.address = address;
      this.inventoryDetails.fulfillmentType = fulfillmentType;
      this.inventoryPromise = promise;
      this.inventoryPromise.then(() => {
        const params = { attributes: { store_id: storeId } };
        if (this.inventoryProblems.length) {
          params.updates = this.inventoryProblems.reduce((updates, item) => ({ ...updates, [item.key]: item.quantity }), {});
        }
        const update = $.post('/cart/update.js', params, null, 'json');
        if (this.inventoryProblems.length) {
          update.done(() => window.location.href = `/pages/checkout?step=1`);
        }
        return update;
      }).always(() => {
        this.inventoryProblems = [];
        this.inventoryPromise = null;
      });
      return $.ajax({
        url: '/apps/meat-me/product_availability',
        type: 'get',
        data: {
          store_id: storeId
        }
      }).then((data) => {

        const inventory = data.inventory.reduce((inventory, product) => ({ ...inventory, [product.product_id]: product }), {});
        this.inventoryProblems = this.checkout.line_items.filter(item => {
          const productSet = item.properties?._product_set ? JSON.parse(item.properties._product_set) : [];
          const isProductSet = productSet.length;
          const quantities = isProductSet ? productSet.map(item => ({ ...item, quantity: item.qty || item.quantity })) : [item];
          return quantities.some(({ product_id, quantity }) => !(product_id in inventory && quantity <= inventory[product_id].quantity));
        }).map(item => ({ ...item, quantity: item.product_id in inventory ? inventory[item.product_id].quantity : 0 }));
        if (!this.inventoryProblems.length) {
          promise.resolve();
        };
      });
    },
    getItemPrice(item) {
      return Number(item.properties._display_price || item.final_price);
    }
  };

  document.querySelectorAll('[data-vue="checkout"]').forEach(el => {
    new Vue({ el, data, computed, watch, created, methods });
  });

})(window.theme);
