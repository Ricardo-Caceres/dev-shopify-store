import '../../styles/components/_modal.scss';
import { disableBodyScroll, enableBodyScroll } from 'body-scroll-lock';

/**
 * Modal component definition
 * This component manages the data necessary for <modal />
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Background click flag
     */
    bgClose: {
      type: Boolean,
      default: false,
    },
    /**
     * Class passed to customize unique styles
     */
    customClass: {
      type: String,
    },
    /**
     * Ability to show/hide close button
     */
    canClose: {
      type: Boolean,
      default: true,
    },
    value: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    isOpen: {
      get() {
        return this.value;
      },
      set(value) {
        this.$emit('input', value);
      },
    },
  },

  watch: {
    /**
     * Toggle body scroll lock based on state of isOpen variable
     * 'immediate' condition and 'nextTick' function are safety fallbacks if modal does not
     * already exist on page load (when created via v-if for example)
     */
    isOpen: {
      handler(isOpen) {
        this.$nextTick(() => {
          const { modalContainer } = this.$refs;
          if (isOpen) {
            disableBodyScroll(modalContainer);
          } else {
            enableBodyScroll(modalContainer);
          }
        });
      },
      immediate: true,
    },
  },

  methods: {
    /**
     * Close modal
     */
    close() {
      this.isOpen = false;
    },
    /**
     * Open modal
     */
    open() {
      this.isOpen = true;
    },
    /**
     * Toggle modal state
     */
    toggle() {
      this.isOpen = !this.isOpen;
    },
  },

  /**
   * Removal of body scroll lock if modal is destroyed rather than made invisible
   * via isOpen variable
   */
  beforeDestroy() {
    const { modalContainer } = this.$refs;
    enableBodyScroll(modalContainer);
  },

  /**
   * Loaded via x-template rendered in theme.liquid
   */
  template: '#vue-modal',
};
