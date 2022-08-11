import TinySlider from 'vue-tiny-slider';
import ProductPricing from './ProductPricing';
import ProductRating from './ProductRating';
import ConversionTracking from './ConversionTracking';
import { persistTrackingData } from '../utilities/algoliaTracking';
import Favorites from './Favorites';
import TrackSliderDrag from '../mixins/TrackSliderDrag';
import ProductBadges from '../mixins/ProductBadges';

import '../../styles/components/_product-tile.scss';
import '../../styles/components/_slider.scss';

export default {
  mixins: [TrackSliderDrag, ProductBadges],
  components: {
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    ProductPricing,
    ProductRating,
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
    ConversionTracking,
    tippy: () => import(/* webpackChunkName: "tippy" */ 'vue-tippy').then(({ TippyComponent }) => TippyComponent),
    Favorites,
    TinySlider,
  },
  props: {
    /**
     * Product data
     */
    product: Object,
    collection: Object,
    // TODO: bring isTouch back into use
    // isTouch: {
    //   type: Boolean,
    //   default: true,
    // },
    index: Number,
  },
  data() {
    return {
      isAlternateImageShown: false,
      isPriceEstimateShown: false,
      isReviewsShown: false,
      galleryReady: false,
      isDragging: false,
    };
  },
  computed: {
    /**
     * @returns {string} - The url for the product, possibly within the current collection
     */
    url() {
      return (this.collection?.url || '') + this.product.url;
    },
    /**
     * @returns {string} - Product id
     */
    id() {
      return this.product.id;
    },
    /**
     * @returns {string} - Number of pieces for the product
     */
    pieces() {
      // Remove all whitespace from pieces
      return this.product.pieces.split(/\s+/).join('');
    },
    /**
     * Returns the number of pieces as a number, may be NaN for piece ranges (ex: 5-6 pieces)
     *
     * @returns {number} - Parsed number
     */
    piecesCount() {
      if (this.pieces.indexOf('-') >= 0) {
        return NaN;
      }
      return parseInt(this.pieces, 10);
    },
    /**
     * @returns {object[]} - At most 4 images to show on the tile
     */
    galleryImages() {
      return [...this.product.images].splice(0, 4);
    },
    queryID() {
      return this.product?.tracking_data?.queryID;
    },
    algoliaIndexName() {
      return this.product?.tracking_data?.index;
    },
    algoliaTrackingUrl() {
      let { url } = this;
      if (this.queryID) {
        const algoliaHitUrl = new URL(window.location.origin.concat(url));
        algoliaHitUrl.searchParams.append('algoliaHit', 'true');
        url = algoliaHitUrl.href;
      }

      return url;
    },
    pricePerUnit() {
      if (!this.product.price_per_unit || !this.product.variable_weight) return '';
      return `${this.$options.filters.money(this.product.price_per_unit)} / ${this.product.weight_unit}`;
    },
    isProductBundle() {
      return this.product.product_set;
    },
    isProductFavorite() {
      return this.collection?.handle === 'favorites';
    },
    variant() {
      return this.product.selected_or_first_available_variant;
    },
    /**
     * TODO: Decouple this functionality into a watcher
     *
     * @returns {boolean} - Whether the product is in stock
     */

    inStock() {
      if (this.$parent.slider != null) {
        this.$nextTick(() => {
          this.$parent.slider.rebuild();
        });
      }
      return this.variant.inventory_quantity > 0;
    },
    isMembershipProduct() {
      return this.product.is_membership;
    },
  },
  watch: {
    isReviewsShown(reviewModalState) {
      this.$emit('modal-toggle', reviewModalState);
    },
  },
  methods: {
    handleProductClick(e) {
      if (!this.$el.closest('.slider-drag')) {
        persistTrackingData(this.product);
        window.location.href = e.currentTarget.href;
      }
    },
    // TODO: bring back into use with isTouch()
    // showAlternateImage() {
    //   if (!this.isTouch) return;
    //   this.isAlternateImageShown = true;
    // },
    // hideAlternateImage() {
    //   if (!this.isTouch) return;
    //   this.isAlternateImageShown = false;
    // },
    /**
     * This method opens the YOTPO reviews modal for a product
     *
     * If the product tile is part of a slider, we need to fire an event that gets captured by
     * the specific slider in which it exists. This is due to the possibility that there can be
     * multiple slider instances on a single page. We send the target parent in the event,
     * to know which slider's modal to open (pre-checkout page has a specific target class).
     *
     * In cases where the product tile is not part of a slider (ex: PLP tiles & search result tiles)
     * only 1 modal instance exists on the page, so we simply use a data attribute trigger it.
     *
     * @param {*} product - Product for which to open the reviews modal
     */
    openReviewsModal(product) {
      const sliderParent = this.$el.closest('.section--slider');

      if (sliderParent) {
        const onPreCheckoutPage = document.getElementById('shopify-section-checkout_recommendations');
        const parentContainer = onPreCheckoutPage ? this.$el.closest('.checkout-recommendations__inner') : sliderParent;

        const detail = { product, target: parentContainer };
        const event = new CustomEvent('openReviewsModal', { detail });

        document.dispatchEvent(event);
      } else {
        this.isReviewsShown = true;
      }
    },
  },
  mounted() {
    if (this.$refs.tinySlider) {
      this.trackSliderDrag();
    }
  },
  template: '#product-tile',
};
