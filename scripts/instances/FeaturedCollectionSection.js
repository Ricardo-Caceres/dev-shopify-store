import ProductSlider from '../components/ProductSlider';
import CustomerRepository from '../objects/Customer/Repository';

/**
 * Featured collection section options
 */
export default {
  name: 'Featured Collection',
  data() {
    return {
      isReviewsShown: false,
      product: {},
      customer: CustomerRepository.getCustomer(),
    };
  },
  components: {
    ProductSlider,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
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
  },
  mounted() {
    document.addEventListener('openReviewsModal', this.openReviews);
  },
  destroyed() {
    document.removeEventListener('openReviewsModal', this.openReviews);
  },
};
