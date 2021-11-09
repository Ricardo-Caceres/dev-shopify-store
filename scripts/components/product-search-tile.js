((theme, Vue, $) => {

  /**
   * A custom directive to show activate the tippy
   * tooltip on tooltip elements
   */
  Vue.directive('tippy-tooltip', {
    inserted(el) {
      theme.createTooltip(el);
    }
  });

  /**
   * A custom directive add an ajax atc
   * listener to a product form
   */
  Vue.directive('product-atc', {
    inserted(el) {
      theme.productAtc(el);
    }
  });

  /**
   * A vue mixin to represent a single product
   * result from an Algolia search
   */
  const search_result_mixin = {
    props: {
      hit: { type: Object, required: true }
    },
    computed: {
      metafields() {
        return (this.hit.meta && this.hit.meta.wildfox) || {};
      },
      product_price() {
        let price = parseInt(this.hit.price * 100);
        return Shopify.formatMoney(price);
      },
      display_price() {
        let price = parseInt(this.metafields.display_price) || (this.hit.price * 100);
        return Shopify.formatMoney(price);
      },
      subtitle() {
        return this.metafields.product_sub || '';
      },
      price_per_unit() {
        return Shopify.formatMoney(this.metafields.price_per_unit);
      },
      pieces() {
        let unit_pieces = this.metafields.quantity_units_pieces;
        let pieces = parseInt(unit_pieces);
        let pieces_plurality = pieces === 1 ? 'one' : 'other';
        return `${unit_pieces} ${theme.locales.product.pieces[pieces_plurality]}`;
      },
      badge() {
        let badge = this.hit.named_tags.badge_collection;
        if (badge) {
          return {
            name: badge,
            url: theme.badges[badge.handleize()]
          };
        }
        return undefined;
      },
      review() {
        if (this.hit.meta.yotpo && this.hit.meta.yotpo.bottomline) {
          let yotpoBottomLine = this.hit.meta.yotpo.bottomline;

          yotpoBottomLine = yotpoBottomLine.replace('Write a review', this.writeReviewStr);
          yotpoBottomLine = yotpoBottomLine.replace('Review', this.reviewStr);

          return yotpoBottomLine;
        }

        return undefined;
      },
    },
    methods: {
      /**
       * Hides the product's review stars if there are no reviews yet
       */
      hideEmptyReviews() {
        const productTile = this.$el;
        const reviewStars = productTile.querySelector('.yotpo-stars');

        if (reviewStars) {
          const hasReviews = reviewStars.querySelector('.yotpo-icon-star') || reviewStars.querySelector('.yotpo-icon-half-star');

          if (!hasReviews) {
            reviewStars.classList.add("hidden");
          }
        }
      }
    },
    mounted() {
      const data = {
        id: this.hit.id,
        title: this.hit.title,
        price: this.display_price,
      }

      const modalConfigs = {
        async: true,
        mainElement: '.js-modal-product-review',
        closeModalTrigger: '.js-close-modal',
        openModalTriggers: '.js-trigger-collection-review-modal',
        productTitles: '.js-product-titles'
      }

      this.hideEmptyReviews();
      new theme.Reviews(data, 'js-trigger-collection-review-modal', modalConfigs, this.$el);
    },
  }

  /**
   * A component for product preview thumbnails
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

  /**
   * A component for full gallery product tiles
   */
  Vue.component('product-search-tile', {
    mixins: [search_result_mixin],
    delimiters: ['${', '}'],
    data() {
      return {
        placeholder: theme.assets.product_placeholder_image,
        handle: this.hit.handle,
        reviewStr: theme.locales.product.review,
        writeReviewStr: theme.locales.product.write_review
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
      is_gallery() {
        return this.images.length > 1;
      },
      product_bundle() {
        if (this.metafields.bundle_product_ids) {
          return JSON.parse(this.metafields.bundle_product_ids);
        } else {
          return [{
            product_id: parseInt(this.hit.id),
            qty: 1
          }];
        }
      },
      bundle_product_ids_property() {
        return JSON.stringify(this.product_bundle);
      }
    },
    mounted() {
      if (this.is_gallery) {
        theme.tileSlideshowPreview.addTile(this.$el);
      }
    },
    template: "#vue-product-search-tile"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
