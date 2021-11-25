import TinySlider from 'vue-tiny-slider';
import { URL_PARAM } from '../objects/Constants';
import Favorites from '../components/Favorites';
import Klaviyo from '../utilities/klaviyo';
import productFactory from '../objects/Product/Factory';
import variantFactory from '../objects/Variant/Factory';
import ProductForm from '../components/ProductForm';
import ProductRating from '../components/ProductRating';
import onFirstIntersect from '../utilities/onFirstIntersect';
import CustomerRepository from '../objects/Customer/Repository';
import '../../styles/ui/_slider.scss';
import '../../styles/sections/_product-suggestions.scss';
import { trackProductViewed } from '../utilities/algoliaTracking';

/**
 * @constant {object} productData - Product data
 * @constant {string} klaviyoId - Klaviyo company ID
 */
const { product: productData, settings: { klaviyoId } } = window.theme;

const customer = CustomerRepository.getCustomer();
/** @constant {boolean} lazyLoadSections - True if in the theme customizer */
const lazyLoadSections = !!window.Shopify.designMode;

/**
 * Product instance options
 */
export default {
  name: 'ProductPage',
  components: {
    Favorites,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'nosto-slider': () => import(/* webpackChunkName: "nosto-slider" */ '../components/NostoSlider'),
    ProductForm,
    'product-slider': () => import(/* webpackChunkName: "product-slider" */ '../components/ProductSlider'),
    ProductRating,
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
    'recipes-slider': () => import(/* webpackChunkName: "recipes-slider" */ '../components/RecipesSlider'),
    TinySlider,
  },
  data: {
    /**
     * Product data
     */
    customer,
    product: productFactory.create(productData),
    galleryReady: false,
    isModalOpen: false,
    showRecipes: lazyLoadSections,
    showReviews: false,
    showSuggestions: lazyLoadSections,
    isReviewsShown: false,
    reviewsProduct: {},
  },
  computed: {
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
    isAlgoliaHit() {
      const url = new URL(window.location.href);
      const isAlgoliaHit = url.searchParams.get('algoliaHit');
      return (isAlgoliaHit === 'true');
    },
  },
  watch: {
    'product.selected_variant': ['updateClasses', 'updateHistory'],
  },
  /**
   * Auto-select variant
   */
  created() {
    const { handle } = window.theme.product;
    productFactory.load(window.theme.product, { handle }).then((product) => {
      this.product = product;

      if (this.isAlgoliaHit) {
        trackProductViewed(this.product);
      }
      this.product.selected_variant = this.product.selected_or_first_available_variant;

      Promise.all(this.product.variants
        .map((variantData) => variantFactory
          .load(variantData, { sku: variantData.sku, product_set: this.product.product_set })
          .then((variant) => Object.assign(variantData, variant))));
    });
  },
  /**
   * Update Liquid-rendered template
   */
  mounted() {
    document.addEventListener('openReviewsModal', this.openReviews);
    this.updateClasses(this.product.selected_variant);

    setTimeout(this.trackProductView, 5000);
    if (this.$refs.productRecipes) {
      onFirstIntersect(this.$refs.productRecipes).then(() => {
        this.showRecipes = true;
      });
    }
    if (this.$refs.productSuggestions) {
      onFirstIntersect(this.$refs.productSuggestions).then(() => {
        this.showSuggestions = true;
      });
    }
    if (this.$refs.productReviews) {
      onFirstIntersect(this.$refs.productReviews).then(() => {
        this.showReviews = true;
      });
    }
  },
  destroyed() {
    document.removeEventListener('openReviewsModal', this.openReviews);
  },
  methods: {
    trackProductView() {
      Klaviyo(klaviyoId).then(({ track }) => {
        track(['track', 'Viewed Product', {
          Name: this.product.title,
          ProductID: this.product.id,
          Categories: this.product.collections.map(({ title }) => title),
          ImageUrl: this.product.featured_image,
          Url: window.location.origin + this.product.url,
          Brand: this.product.vendor,
          Price: this.$options.filters.money(this.product.price),
          CompareAtPrice: this.$options.filters.money(this.product.compare_at_price),
        }]);
        track(['trackViewedItem', {
          Title: this.product.title,
          ItemId: this.product.id,
          Categories: this.product.collections.map(({ title }) => title),
          ImageUrl: this.product.featured_image,
          Url: window.location.origin + this.product.url,
          Metadata: {
            Brand: this.product.vendor,
            Price: this.$options.filters.money(this.product.price),
            CompareAtPrice: this.$options.filters.money(this.product.compare_at_price),
          },
        }]);
      });
    },
    /**
     * Update classes based on selected variant
     * Classes must be updated this way because they are statically rendered in Liquid
     *
     * @param {?object} variant - Selected variant or null if none selected
     */
    updateClasses(variant) {
      const selection = variant || this.product;
      this.$el.classList.toggle('availability--in-stock', selection.available);
      this.$el.classList.toggle('availability--out-of-stock', !selection.available);
      this.$el.classList.toggle('price--sale', selection.compare_at_price > selection.price);
      this.$el.classList.toggle('price--regular', selection.compare_at_price <= selection.price);
    },
    /**
     * Update history state based on selected variant
     *
     * @param {?object} variant - Selected variant or null if none selected
     */
    updateHistory(variant) {
      const url = new URL(window.location);
      if (variant) {
        url.searchParams.set(URL_PARAM, variant.id);
      } else {
        url.searchParams.delete(URL_PARAM);
      }
      window.history.replaceState(this.$data, '', url.toString());
    },
    scrollToReviews() {
      if (this.showReviews) {
        window.location.href = '#reviews';
      } else {
        this.showReviews = true;
        setTimeout(() => { window.location.href = '#reviews'; }, 500); // Waits for reviews section to load before scrolling
      }
    },
    openReviews({ detail: { product } }) {
      this.reviewsProduct = product;
      this.isReviewsShown = true;
    },
  },
};
