((theme, Vue, $) => {
  /**
   * A vue component to represent a single line item
   */
  Vue.component('cart-line-item', {
    props: {
      item: { type: Object, required: true }
    },
    computed: {
      display_price() {
        let price = parseInt(this.item.properties && this.item.properties._display_price) || this.item.price;
        return Shopify.formatMoney(price);
      },
      price_per_unit() {
        return Shopify.formatMoney(parseInt(this.item.properties._price_per_unit));
      },
      featured_image() {
        if (!this.item.featured_image.url) {
          return theme.assets.product_placeholder_image;
        }
        return theme.utils.getSizedImageUrl(this.item.featured_image.url, '166x166_crop_center');
      },
      pieces() {
        let unit_pieces = this.item.properties._quantity_units_pieces;
        let pieces = parseInt(unit_pieces);
        let pieces_plurality = pieces === 1 ? 'one' : 'other';
        return `${unit_pieces} ${theme.locales.product.pieces[pieces_plurality]}`;
      },
      is_weight_set() {
        return this.item.properties?._net_weight && !JSON.parse(this.item.properties?._bundle_product_ids).length
      }
    },
    methods: {
      remove() {
        theme.cart.remove(this.item.key);
      }
    },
    template: "#js-cart-line-item"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
