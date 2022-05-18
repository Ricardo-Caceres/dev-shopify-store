import KlaviyoNewsletterForm from './KlaviyoNewsletterForm';
import '../../styles/components/_trade-area.scss';

/**
 * Trade area component definition
 * This component manages the data necessary for <trade-area />
 *
 * @type {object}
 */
export default {
  components: {
    KlaviyoNewsletterForm,
  },

  props: {
    /**
     * Funtion from modal
     */
    close: Function,
    /**
     * Customer location
     */
    location: String,
    /**
     * State of delivery area null|boolean
     */
    locationServed: Boolean,
  },
  /**
   * @typedef {object} TradeArea
   * @property {string} tradeAreaLocation - Component level location
   * @property {boolean} showCloseModal - Show close button
   */
  /**
   * Trade area data
   *
   * @returns {object} Component instance data
   */
  data() {
    return {
      formShown: false,
      tradeAreaLocation: this.location,
    };
  },

  computed: {
    /**
     * Check when to show close button
     *
     * @returns {boolean} Location from customer object
     */
    showCloseModal() {
      return this.location !== '';
    },
  },

  methods: {
    /**
     * Toggle form show/hide
     */
    toggleForm() {
      this.formShown = !this.formShown;
    },
    /**
     * Communicate location to Trade instance
     */
    updateLocation() {
      this.$emit('update-location', this.tradeAreaLocation);
    },
  },
};
