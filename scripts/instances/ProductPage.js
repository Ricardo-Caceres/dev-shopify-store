import TinySlider from 'vue-tiny-slider';
import SlideUpDown from 'vue-slide-up-down';
import { URL_PARAM } from '../objects/Constants';
import Favorites from '../components/Favorites';
import Klaviyo from '../utilities/klaviyo';
import productFactory from '../objects/Product/Factory';
import variantFactory from '../objects/Variant/Factory';
import ProductForm from '../components/ProductForm';
import ProductRating from '../components/ProductRating';
import ProductPricing from '../components/ProductPricing';
import ProductGallery from '../components/ProductGallery';
import onFirstIntersect from '../utilities/onFirstIntersect';
import onAllIntersect from '../utilities/onAllIntersect';
import CustomerRepository from '../objects/Customer/Repository';
import '../../styles/ui/_slider.scss';
import '../../styles/sections/_product-suggestions.scss';
import { trackProductViewed } from '../utilities/algoliaTracking';
import scrollTo from '../utilities/scrollTo';
import ProductBadges from '../mixins/ProductBadges';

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
  mixins: [ProductBadges],
  components: {
    Favorites,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'nosto-slider': () => import(/* webpackChunkName: "nosto-slider" */ '../components/NostoSlider'),
    ProductForm,
    'product-slider': () => import(/* webpackChunkName: "product-slider" */ '../components/ProductSlider'),
    ProductRating,
    ProductPricing,
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
    'recipes-slider': () => import(/* webpackChunkName: "recipes-slider" */ '../components/RecipesSlider'),
    TinySlider,
    ProductGallery,
    SlideUpDown,
  },
  data: {
    /**
     * Product data
     */
    customer,
    product: productFactory.create(productData),
    galleryReady: false,
    showRecipes: lazyLoadSections,
    showReviews: false,
    showSuggestions: lazyLoadSections,
    showNosto: lazyLoadSections,
    isReviewsShown: false,
    reviewsProduct: {},
    isVideoModalOpen: false,
    isNutritionModalOpen: false,
    bundleOpen: false,
    inventoryLoaded: false,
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
    pieces() {
      // Remove all whitespace from pieces
      if (this.product.pieces) {
        return this.product.pieces.split(/\s+/).join('');
      }
      return null;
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
    productNetWeight() {
      return `${this.product.variable_weight ? this.$t('product.approx') : ''} ${this.product.net_weight ? this.product.net_weight : ''} ${this.product.weight_unit}`;
    },
    isProductBundle() {
      return this.product.product_set;
    },
    inStock() {
      return this.product.selected_or_first_available_variant.inventory_quantity > 0;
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
      this.inventoryLoaded = true;
    });
  },
  /**
   * Update Liquid-rendered template
   */
  mounted() {
    const payloadDL = {
      event: 'view_item_wf',
      ecommerce: {
        currency: 'MXN',
        value: this.product.price_per_unit / 100,
        items: [
          {
            item_id: this.product.variants[0].sku,
            item_name: this.product.title,
            affiliation: 'Wild Fork Web',
            coupon: '',
            currency: 'MXN',
            discount: 0,
            index: 1,
            item_brand: this.product.vendor || 'Wild Fork',
            item_category: this.product.tags[0].split('category_').join(''),
            item_category2: this.product.tags[1].split('class:').join(''),
            item_category3: this.product.reviews_average,
            item_category4: this.product.reviews_count,
            item_list_name: 'Product page',
            item_variant: this.product.variants[0].title,
            price: this.product.price_per_unit / 100,
            quantity: 1,
          },
        ],
      },
    };
    window.dataLayer.push(payloadDL);

    document.addEventListener('openReviewsModal', this.openReviews);
    this.updateClasses(this.product.selected_variant);

    document.querySelectorAll('.product-accordion__item').forEach((element) => {
      element.querySelector('.product-accordion__trigger').addEventListener('click', () => {
        element.classList.toggle('active');
      });
      element.querySelector('.product-accordion__trigger').addEventListener('keyup', (event) => {
        if (event.keyCode === 13 || event.keyCode === 32) {
          event.preventDefault();
          element.classList.toggle('active');
        }
      });
    });

    document.querySelectorAll('.sticky-atc__anchor-link[href^="#"]').forEach((trigger) => {
      trigger.onclick = (anchor) => {
        anchor.preventDefault();
        const hash = trigger.getAttribute('href');
        const target = document.querySelector(hash);
        this.$nextTick(() => {
          const scrollTop = window.scrollY
            || document.documentElement.scrollTop
            || document.body.scrollTop;
          const elementTop = target.getBoundingClientRect().top + scrollTop;
          const headerHeight = document.querySelector('.site-header').clientHeight;
          const reviewTop = elementTop - headerHeight;
          window.scrollTo({ left: 0, top: reviewTop, behavior: 'smooth' });
        });
      };
    });

    const videoModal = document.querySelector('.product-video__container .modal__content');
    const videoClose = document.querySelector('.product-video__container .modal__close');
    const video = document.querySelector('.product-video');

    if (video) {
      document.addEventListener('click', () => {
        // eslint-disable-next-line max-len, no-restricted-globals
        const isClickModalSafe = videoModal.contains(event.target) && !videoClose.contains(event.target);
        const videoURL = video.getAttribute('src');
        if (!isClickModalSafe) {
          video.contentWindow.location.replace('');
          video.contentWindow.location.replace(videoURL);
        }
      });
    }

    setTimeout(this.trackProductView, 5000);
    if (this.$refs.productRecipes) {
      onFirstIntersect(this.$refs.productRecipes).then(() => {
        this.showRecipes = true;
      });
    }
    if (this.$refs.productNosto) {
      onFirstIntersect(this.$refs.productNosto).then(() => {
        this.showNosto = true;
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

    onAllIntersect();

    this.showRecipes = true;
    this.showReviews = true;
    this.showSuggestions = true;
    this.showNosto = true;
  },
  destroyed() {
    document.removeEventListener('openReviewsModal', this.openReviews);
  },
  methods: {
    trackProductView() {
      Klaviyo(klaviyoId).then(({ track, viewedItem }) => {
        track(['Viewed Product', {
          Name: this.product.title,
          ProductID: this.product.id,
          Categories: this.product.collections.map(({ title }) => title),
          ImageUrl: this.product.featured_image,
          Url: window.location.origin + this.product.url,
          Brand: this.product.vendor,
          Price: this.$options.filters.money(this.product.price),
          CompareAtPrice: this.$options.filters.money(this.product.compare_at_price),
        }]);
        viewedItem({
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
        });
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
    // TODO: refactor scrollTo functions. Add a generic utility function.
    scrollToReviews() {
      const element = this.$refs.productReviews;
      this.$nextTick(() => {
        const scrollTop = window.scrollY
          || document.documentElement.scrollTop
          || document.body.scrollTop;
        const elementTop = element.getBoundingClientRect().top + scrollTop;
        const headerHeight = document.querySelector('.site-header').clientHeight;
        const reviewTop = elementTop - headerHeight;
        window.scrollTo({ left: 0, top: reviewTop, behavior: 'smooth' });
      });
    },
    scrollToAccordion(refName) {
      const element = this.$refs[refName];
      const headerHeight = document.querySelector('.site-header').clientHeight;
      const elTop = element.offsetTop - headerHeight;

      window.scrollTo({ left: 0, top: elTop, behavior: 'smooth' });
    },
    openAccordion(refName) {
      const element = this.$refs[refName];
      element.classList.add('active');
    },
    openVariableWeight(refName) {
      scrollTo('.accordion_variable_weight');

      this.openAccordion(refName);
    },
    openReviews({ detail: { product } }) {
      this.reviewsProduct = product;
      this.isReviewsShown = true;
    },
    openVideoModal() {
      this.isVideoModalOpen = true;
    },
    openNutritionModal() {
      this.isNutritionModalOpen = true;
    },
  },
};
