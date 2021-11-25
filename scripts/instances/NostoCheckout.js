import NostoSlider from '../components/NostoSlider';

export default {
  data() {
    return {
      isReviewsShown: false,
      isOOSRecommendationsOpen: false,
      product: {},
    };
  },
  components: {
    NostoSlider,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
    'oos-recommendations': () => import(/* webpackChunkName: "OOSRecommendations" */ '../components/OOSRecommendations'),
  },
  methods: {
    openReviews({ detail: { product, target } }) {
      // In the case of multiple featured sliders on the page, we target only the correct one
      if (target === this.$el) {
        this.product = product;
        this.isReviewsShown = true;
      }
    },
    openOOSRecommendations(e) {
      if (!this.isOOSRecommendationsOpen) {
        e.preventDefault();
        this.isOOSRecommendationsOpen = true;
        document.body.classList.add('oos-recommendations--is-opened');
      }
    },
    closeRecommendations() {
      this.isOOSRecommendationsOpen = false;
      document.body.classList.remove('oos-recommendations--is-opened');
    },
    closeRecommendationsBlur(event) {
      const { target } = event;

      if (target.classList.contains('flyout__overlay')) this.closeRecommendations();
    },
  },
  mounted() {
    document.addEventListener('click', this.closeRecommendationsBlur);
    document.addEventListener('openReviewsModal', this.openReviews);
    window.addEventListener('open-oos-recommendations', this.openOOSRecommendations);
  },
  destroyed() {
    document.addEventListener('click', this.closeRecommendationsBlur);
    document.removeEventListener('openReviewsModal', this.openReviews);
    window.removeEventListener('open-oos-recommendations', this.openOOSRecommendations);
  },
};
