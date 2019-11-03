((theme, Vue, $) => {
  function coerce(value, min, max) {
    return Math.max(Math.min(value, max), min);
  }

  Vue.component('product-quantity-spinner', {
    data() {
      return {
        min: 1,
        item_quantity: this.item.quantity
      };
    },
    props: {
      item: { type: Object, required: true }
    },
    computed: {
      max() {
        return (this.item.properties && parseInt(this.item.properties._inventory)) || 10;
      },
      quantity: {
        get() {
          return this.item_quantity;
        },
        set(value) {
          let requested_quantity = parseInt(value);

          if (isNaN(requested_quantity)) {
            this.$forceUpdate();
            return;
          }

          let new_quantity = coerce(requested_quantity, this.min, this.max);

          if (new_quantity === this.item_quantity) {
            this.$forceUpdate();
            return;
          }

          this.item_quantity = new_quantity;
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
