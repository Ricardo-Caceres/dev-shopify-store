import '../../styles/snippets/_oos-recommendations.scss';
import '../../styles/components/_flyout.scss';
import ProductTile from './ProductTile';

/**
 * Header instance options
 */
export default {
  components: {
    ProductTile,
  },
  props: {
    closeRecommendations: {
      type: Function,
      required: true,
    },
  },
  data() {
    return {
      OOSRecommendations: [],
      indexOfFallbackRecommendations: -1,
      isReviewModalOpen: false,
    };
  },
  computed: {
    wrapperClasses() {
      return { scrollable: !this.isReviewModalOpen };
    },
  },
  methods: {
    openOOSRecommendations(e) {
      e.preventDefault();
      const focusElement = document.activeElement;
      this.OOSRecommendations = e.detail.results;
      this.indexOfFallbackRecommendations = this.getIndexOfFallbacks(this.OOSRecommendations);
      const openOOSRecommendations = new CustomEvent('open-oos-recommendations');
      window.dispatchEvent(openOOSRecommendations);
      this.$nextTick(() => {
        this.$refs.oosFlyout.focus();
      });
      document.querySelector('.oos-recommendations__close').addEventListener('click', () => {
        focusElement.focus();
      });
    },
    getIndexOfFallbacks(recommendations) {
      // Index of first fallback recommendation, to know where to add a notice in the flyout
      // (-1 is returned if no fallbacks)
      return recommendations.findIndex((item) => item.fallback_recommendation);
    },
    handleModalToggle(reviewModalState) {
      this.isReviewModalOpen = reviewModalState;
    },
  },
  mounted() {
    window.addEventListener('get-oos-recommendations', this.openOOSRecommendations);
  },
  destroyed() {
    window.removeEventListener('get-oos-recommendations', this.openOOSRecommendations);
  },
};
