import Yotpo from '../utilities/yotpo';
import '../../styles/vendors/yotpo.scss';

const { shop: { currency, url: shopUrl }, settings: { yotpoAppKey } } = window.theme;

/**
 * Product reviews component definition
 * Product reviews powered by Yotpo
 */
export default {
  props: {
    product: {
      type: Object,
      required: true,
    },
    currency: {
      type: String,
      default: currency,
    },
  },
  /**
   * Refresh Yotpo widgets after the component is mounted
   */
  mounted() {
    const { refreshWidgets } = Yotpo(yotpoAppKey);
    this.$nextTick().then(refreshWidgets);
  },
  methods: {
    fullUrl(path) {
      return shopUrl + path;
    },
  },
  template: `
    <div class="yotpo yotpo-main-widget"
      :data-product-id="product.id"
      :data-price="product.price"
      :data-currency="currency"
      :data-name="product.title"
      :data-url="fullUrl(product.url)"
      :data-image-url="product.featured_image"
    ></div>
  `,
};
