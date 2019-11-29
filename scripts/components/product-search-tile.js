((theme, Vue, $) => {
  /**
   * A vue component to represent a single product
   * result from an Algolia search
   */
  Vue.component('product-search-tile', {
    props: {
      hit: { type: Object, required: true }
    },
    computed: {
      metafields() {
        return (this.hit.meta && this.hit.meta.wildfox) || {};
      },
      display_price() {
        let price = parseInt(this.metafields.display_price) || (this.hit.price * 100);
        return Shopify.formatMoney(price);
      },
      price_per_unit() {
        return Shopify.formatMoney(this.metafields.price_per_unit);
      },
      featured_image() {
        if (!this.hit.image) {
          return theme.assets.product_placeholder_image;
        }
        return theme.utils.getSizedImageUrl(this.hit.image, '122x122_crop_center');
      },
      pieces() {
        let unit_pieces = this.metafields.quantity_units_pieces;
        let pieces = parseInt(unit_pieces);
        let pieces_plurality = pieces === 1 ? 'one' : 'other';
        return `${unit_pieces} ${theme.locales.product.pieces[pieces_plurality]}`;
      }
    },
    template: "#vue-product-search-thumbnail"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
