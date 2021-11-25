import SlideUpDown from 'vue-slide-up-down';

import '../../styles/components/_search-facet.scss';

/**
 * A component to contain a search facet (ex: "Type")
 * with its associated refinements (ex: "Pork", "Beef", etc.).
 * Refinements are listed in a dropdown menu that can be toggled.
 */
export default {
  components: {
    SlideUpDown,
  },
  model: {
    prop: 'activeValues',
  },
  props: {
    activeValues: { type: Array, required: true },
    /**
     * The facet object describing this facet
     */
    facet: { type: Object, required: true },
    /**
     * The facet information from the latest search result
     */
    stats: { type: Object },
    /**
     * The currently opened menu
     */
    openedSubMenu: { type: String },
  },
  computed: {
    /**
     * Count the number of active refinements for this facet
     *
     * @returns {number} Active refinement count
     */
    activeCount() {
      return this.activeValues.length;
    },
    /**
     * @returns {boolean} Whether this menu is open or not
     */
    facetExpanded() {
      return this.openedSubMenu === this.facet.name;
    },
  },
  methods: {
    /**
     * Request the parent component to open this menu
     */
    toggleDropdown() {
      this.$emit('open-sub-menu', this.facetExpanded ? '' : this.facet.name);
    },
    /**
     * Add facet refinement
     *
     * @param {string} value - Refinement value
     */
    addFilter(value) {
      this.$emit('input', this.activeValues.concat(value));
    },
    /**
     * Remove facet refinement
     *
     * @param {string} value - Refinement value
     */
    removeFilter(value) {
      this.$emit('input', this.activeValues.filter((activeValue) => activeValue !== value));
    },
    outClick(event) {
      if (this.facetExpanded && !this.$el.contains(event.target)) {
        this.$emit('open-sub-menu', '');
      }
    },
  },
  mounted() {
    document.getElementById('MainContent').addEventListener('click', this.outClick);
  },
  destroyed() {
    document.getElementById('MainContent').removeEventListener('click', this.outClick);
  },
  template: '#vue-search-facet',
};
