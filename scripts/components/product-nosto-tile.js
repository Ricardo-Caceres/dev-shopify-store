((theme, Vue, $) => {
  const BADGE_PREFIX = 'badge_collection:';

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
      product: { type: Object, required: true }
    },
    computed: {
      metafields() {
        return (this.product.metafields && this.product.metafields.wildfox) || {};
      },
      product_price() {
        let price = parseInt(this.product.price * 100);
        return Shopify.formatMoney(price);
      },
      display_price() {
        let price = parseInt(this.metafields.display_price) || (this.hit.price * 100);
        if (this.metafields.product_set) {
          price = JSON.parse(this.metafields.product_set).display_price;
        }
        return price;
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
        const collectionBadge = this.product.tags.find((tag) => tag.startsWith(BADGE_PREFIX));

        if (collectionBadge) {
          const badge = collectionBadge.substr(BADGE_PREFIX.length);

          return {
            name: badge,
            url: theme.badges[badge.handleize()]
          };
        } else {
          return undefined;
        }
      },
      variant_id() {
        if (this.product.variants.length) return this.product.variants[0].id;
      },
      review() {
        if (this.product.metafields.yotpo && this.product.metafields.yotpo.bottomline) {
          let yotpoBottomLine = this.product.metafields.yotpo.bottomline;

          yotpoBottomLine = yotpoBottomLine.replace('Write a review', this.writeReviewStr);
          yotpoBottomLine = yotpoBottomLine.replace('Review', this.reviewStr);

          return this.renderReviewsHTML(yotpoBottomLine);
        }

        return undefined;
      }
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
      },
      /**
       * Due to the fact that Nosto cannot return markup directly in the metafields,
       * this method evaluates the review string returned from Nosto and creates the HTML
       * markup in an unfortunately hacky way.
       *
       * TODO: Get Nosto to provide a better solution for this case.
       *
       */
      renderReviewsHTML(yotpoString) {
        const STARS_COUNT = 5;
        let stars_markup = '';
        let review_cta_text = '';
        let aria_label_text = '';

        if (yotpoString.includes("Escribe una reseña") || yotpoString.includes("Escriba una opinión")) {
          for (let i = 0; i < STARS_COUNT; i++) {
            stars_markup += `<span class="yotpo-icon yotpo-icon-empty-star rating-star pull-left"></span>`;
          }
          review_cta_text = `Escribe una reseña`;
          aria_label_text = `0.0 star rating`;
        } else {
          const rating = Number(yotpoString.slice(0, yotpoString.indexOf("star")).trim());

          if (rating % 1 === 0) {
            for (let i = 0; i < STARS_COUNT; i++) {
              if (i < Math.floor(rating)) {
                stars_markup += `<span class="yotpo-icon yotpo-icon-star rating-star pull-left"></span>`;
              } else {
                stars_markup += `<span class="yotpo-icon yotpo-icon-empty-star rating-star pull-left"></span>`;
              }
            }
          } else {
            for (let i = 0; i < STARS_COUNT; i++) {
              if (i < Math.floor(rating)) {
                stars_markup += `<span class="yotpo-icon yotpo-icon-star rating-star pull-left"></span>`;
              } else if (i === Math.floor(rating)) {
                stars_markup += `<span class="yotpo-icon yotpo-icon-half-star rating-star pull-left"></span>`;
              } else {
                stars_markup += `<span class="yotpo-icon yotpo-icon-empty-star rating-star pull-left"></span>`;
              }
            }
          }
          review_cta_text = yotpoString.slice(yotpoString.indexOf("rating") + 6, yotpoString.length).trim();
          aria_label_text = yotpoString.slice(0, yotpoString.indexOf("rating")).trim();
        }

        const content = `
          <div class="yotpo-display-wrapper" aria-hidden="false" style="">
            <div class="standalone-bottomline" data-source="offload">
              <div class="yotpo-bottomline pull-left star-clickable" tabindex="0">
                <span class="yotpo-stars">`
                + stars_markup +
                `<span class="sr-only">${aria_label_text}</span>
                </span>
                <a class="text-m" aria-label="${aria_label_text}">${review_cta_text}</a>
                <div class="yotpo-clr"></div>
              </div>
              <div class="yotpo-clr"></div>
            </div>
            <div class="yotpo-clr"></div>
          </div>
        `
        return content;
      }
    },
    mounted() {
      const data = {
        id: this.product.id,
        title: this.product.title,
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
   * A component for full gallery product tiles
   */
  Vue.component('product-nosto-tile', {
    mixins: [search_result_mixin],
    delimiters: ['${', '}'],
    props: {
      is_cart_flyout_action_off: {
        type: Boolean,
        required: false
      }
    },
    data() {
      return {
        placeholder: theme.assets.product_placeholder_image,
        handle: this.product.handle,
        reviewStr: theme.locales.product.review,
        writeReviewStr: theme.locales.product.write_review
      };
    },
    computed: {
      images() {
        const images = [];

        if (this.product.featured_image) {
          images.push(theme.utils.getSizedImageUrl(this.product.featured_image.src, '500x500_crop_center'));
        }

        if (this.metafields.alternate_img_url) {
          images.push(theme.utils.getSizedImageUrl(this.metafields.alternate_img_url, '500x500_crop_center'));
        }

        theme.lazy_load_instance.update();
        return images;
      },
      is_gallery() {
        return this.images.length > 1;
      },
      product_bundle() {
        let bundle = [];
        if (this.metafields.product_set) {
          bundle = JSON.parse(this.metafields.product_set).product_set;
        } else if (this.metafields.bundle_product_ids) {
          bundle = JSON.parse(this.metafields.bundle_product_ids);
        }
        return bundle;
      },
      bundle_product_ids_property() {
        return JSON.stringify(this.product_bundle);
      },
      is_cart_flyout_off() {
        return this.is_cart_flyout_action_off;
      }
    },
    mounted() {
      if (this.is_gallery) {
        theme.tileSlideshowPreview.addTile(this.$el);
      }
    },
    template: "#vue-product-nosto-tile"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
