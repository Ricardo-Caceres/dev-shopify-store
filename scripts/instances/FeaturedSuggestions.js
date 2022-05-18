import '../../styles/components/_featured-suggestions.scss';

/**
 * Featured collection section options
 */
export default {
  name: 'Featured Suggestions',
  data() {
    return {
      isReviewsShown: false,
      suggestionsFound: true,
      product: {},
    };
  },
  components: {
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'nosto-slider': () => import(/* webpackChunkName: "nosto-slider" */ '../components/NostoSlider'),
    'product-slider': () => import(/* webpackChunkName: "product-slider" */ '../components/ProductSlider'),
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
  },
  methods: {
    openReviews({ detail: { product, target } }) {
      // In the case of multiple featured sliders on the page, we target only the correct one
      if (target === this.$el) {
        this.product = product;
        this.isReviewsShown = true;
      }
    },
    hideSuggestions() {
      this.suggestionsFound = false;
    },
  },
  mounted() {
    document.addEventListener('openReviewsModal', this.openReviews);
    document.addEventListener('noSuggestionsFound', this.hideSuggestions);
  },
  destroyed() {
    document.removeEventListener('openReviewsModal', this.openReviews);
    document.removeEventListener('noSuggestionsFound', this.hideSuggestions);
  },
};
