import '../utilities/webpack-path';
import Cookies from 'js-cookie';
import CustomerRepository from '../objects/Customer/Repository';
import onFirstIntersect from '../utilities/onFirstIntersect';

const ccpaCookieName = 'ccpa_accepted';
const ccpaCookieValue = 'accepted';
const ccpaCookieExpires = 365;
const customer = CustomerRepository.getCustomer();

/**
 * Footer instance options
 */
export default {
  name: 'Footer',
  components: {
    'ccpa-notice': () => import(/* webpackChunkName: "ccpa" */ '../components/CcpaNotice'),
    'klaviyo-newsletter-form': () => import(/* webpackChunkName: "newsletter" */ '../components/KlaviyoNewsletterForm'),
  },
  data: {
    ccpaAccepted: Cookies.get(ccpaCookieName) === ccpaCookieValue,
    footerVisible: false,
    customer,
  },
  watch: {
    ccpaAccepted(ccpaAccepted) {
      if (ccpaAccepted) {
        Cookies.set(ccpaCookieName, ccpaCookieValue, { expires: ccpaCookieExpires });
      }
    },
  },
  mounted() {
    onFirstIntersect(this.$el, { rootMargin: '200px' })
      .then(() => {
        this.footerVisible = true;
      });
  },
};
