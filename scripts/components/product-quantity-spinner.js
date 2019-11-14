((theme, Vue, $) => {
  /**
   * A vue component for a number spinner
   * for a product's quantity
   */
  Vue.component('product-quantity-spinner', {
    data() {
      return {
        min: 1
      };
    },
    props: {
      item: { type: Object, required: true }
    },
    computed: {
      max() {
        return (this.item.properties && parseInt(this.item.properties._inventory)) || Number.MAX_SAFE_INTEGER;
      },
      quantity: {
        get() {
          return this.item.quantity;
        },
        set(value) {
          let requested_quantity = parseInt(value);

          if (isNaN(requested_quantity)) {
            this.$forceUpdate(); // Need to force update to propagate canceled changes to input elements
            return;
          }

          let new_quantity = theme.utils.coerce(requested_quantity, this.min, this.max);

          if (new_quantity === this.item.quantity) {
            this.$forceUpdate(); // Need to force update to propagate canceled changes to input elements
            return;
          }

          this.item.quantity = new_quantity;
          this.debouncedUpdate();
        }
      }
    },
    created() {
      this.debouncedUpdate = $.debounce(500, this.updateItem);
    },
    methods: {
      increment() {
        this.quantity += 1;
      },
      decrement() {
        this.quantity -= 1;
      },
      updateItem() {
        theme.cart.update({
          id: this.item.key, quantity: this.quantity
        });
      }
    },
    template: "#vue-quantity-spinner"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
