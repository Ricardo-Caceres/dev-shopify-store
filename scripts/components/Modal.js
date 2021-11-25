import '../../styles/components/_modal.scss';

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
     * Check when modal close remove class from body
     *
     * @param {boolean} isOpen - new open state
     */
    isOpen(isOpen) {
      document.body.classList.toggle('modal--open', isOpen);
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
   * Check when modal opens add class from body
   */
  mounted() {
    if (this.isOpen) {
      document.body.classList.add('modal--open');
    }
  },

  /**
   * Remove class when destroyed
   */
  destroyed() {
    document.body.classList.remove('modal--open');
  },

  /**
   * Loaded via x-template rendered in theme.liquid
   */
  template: '#vue-modal',
};
