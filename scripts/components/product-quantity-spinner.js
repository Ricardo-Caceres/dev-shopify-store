((theme, Vue, $) => {
  const quantity_mixin = {
    mixins: [theme.inventory_mixin],
    data() {
      return {
        min: 1,
      }
    },
    computed: {
      max() {
        return this.inventory
      },
      quantity: {
        get() {
          return this.current_quantity;
        },
        set(value) {
          let requested_quantity = parseInt(value);

          if (isNaN(requested_quantity)) {
            this.$forceUpdate(); // Need to force update to propagate canceled changes to input elements
            return;
          }

          let new_quantity = theme.utils.coerce(requested_quantity, this.min, this.max);

          if (new_quantity === this.current_quantity) {
            this.$forceUpdate(); // Need to force update to propagate canceled changes to input elements
            return;
          }

          this.current_quantity = new_quantity;
        }
      }
    },
    methods: {
      increment() {
        this.quantity += 1;
      },
      decrement() {
        this.quantity -= 1;
      }
    }
  };

  /**
   * A vue component for a number spinner
   * for a line item's quantity
   */
  Vue.component('product-quantity-spinner', {
    mixins: [quantity_mixin],
    props: {
      product_id: { type: Number, required: true }
    },
    data() {
      return {
        current_quantity: 1
      }
    },
    template: "#vue-quantity-spinner"
  });

  /**
   * A vue component for a number spinner
   * for a line item's quantity
   */
  Vue.component('lineitem-quantity-spinner', {
    mixins: [quantity_mixin],
    props: {
      item: { type: Object, required: true }
    },
    computed: {
      current_quantity: {
        get() {
          return this.item.quantity;
        },
        set(value) {
          this.item.quantity = value;
          this.debouncedUpdate();
        }
      },
      product_id() {
        return this.item.product_id;
      }
    },
    created() {
      this.debouncedUpdate = $.debounce(500, this.updateItem);
    },
    methods: {
      updateItem() {
        theme.cart.update({
          id: this.item.key, quantity: this.quantity
        });
      }
    },
    template: "#vue-quantity-spinner"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
