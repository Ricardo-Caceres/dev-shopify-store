((theme, Vue, $) => {

  Vue.directive('tippy-tooltip', {
    inserted: function (el, binding, vnode) {
      theme.createTooltip(el);
    }
  });

  const search_result_mixin = {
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
      pieces() {
        let unit_pieces = this.metafields.quantity_units_pieces;
        let pieces = parseInt(unit_pieces);
        let pieces_plurality = pieces === 1 ? 'one' : 'other';
        return `${unit_pieces} ${theme.locales.product.pieces[pieces_plurality]}`;
      }
    }
  }

  /**
   * A vue component to represent a single product
   * result from an Algolia search
   */
  Vue.component('product-search-thumbnail', {
    mixins: [search_result_mixin],
    computed: {
      thumbnail_image() {
        if (!this.hit.image) {
          return theme.assets.product_placeholder_image;
        }
        return theme.utils.getSizedImageUrl(this.hit.image, '122x122_crop_center');
      }
    },
    template: "#vue-product-search-thumbnail"
  });

  Vue.component('product-search-tile', {
    mixins: [search_result_mixin],
    data() {
      return {
        placeholder: theme.assets.product_placeholder_image
      };
    },
    computed: {
      images() {
        const images = [];
        if (this.hit.image) {
          images.push(theme.utils.getSizedImageUrl(this.hit.image, '500x500_crop_center'));
        }

        if (this.metafields.alternate_img_url) {
          images.push(theme.utils.getSizedImageUrl(this.metafields.alternate_img_url, '500x500_crop_center'));
        }

        return images;
      },
      gallery() {
        return this.images.length > 1;
      }
    },
    mounted() {
      if (this.gallery) {
        theme.tileSlideshowPreview.addTile(this.$el);
      }
    },
    template: "#vue-product-search-tile"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
