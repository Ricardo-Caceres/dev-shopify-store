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
        if (this.metafields.product_set) {
          price = JSON.parse(this.metafields.product_set).display_price;
        }
        return price;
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

          return this.renderReviewsHTML(yotpoBottomLine);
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
      },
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
          console.log('review_cta_text', review_cta_text);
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
