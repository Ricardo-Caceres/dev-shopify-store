import CartRepository from '../objects/Cart/Repository';
import CartForm from '../components/CartForm';
import NostoSlider from '../components/NostoSlider';

/** @constant {object} cartData - Cart data */
const { cart: cartData } = window.theme;

/**
 * Cart instance options
 */
export default {
  name: 'Cart Page',
  components: {
    CartForm,
    NostoSlider,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
  },

  data: {
    /**
     * Cart data singleton
     *
     * @type {object}
     */
    cart: CartRepository.setPartialCart(cartData),
    isReviewsShown: false,
    product: {},
  },
  methods: {
    openReviews({ detail: { product } }) {
      this.product = product;
      this.isReviewsShown = true;
    },
  },
  mounted() {
    document.addEventListener('openReviewsModal', this.openReviews);
  },
  destroyed() {
    document.removeEventListener('openReviewsModal', this.openReviews);
  },
};
