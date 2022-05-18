import SlideUpDown from 'vue-slide-up-down';

import '../../styles/components/_search-facet.scss';

const MENU_KEY = 'sort';

/**
 * A dropdown menu to change Algolia indexes
 * and sort ordering
 */
export default {
  components: {
    SlideUpDown,
  },
  props: {
    /**
     * A list of sort orders, contain a title and index name
     */
    options: { type: Array, required: true },
    /**
     * The currently opened menu
     */
    openedSubMenu: { type: String },
    /**
     * The current index name
     */
    value: { type: String },
  },
  computed: {
    /**
     * @returns {boolean} Whether this menu is open or not
     */
    menuExpanded() {
      return this.openedSubMenu === MENU_KEY;
    },
    /**
     * @returns {string} The title of the current index
     */
    currentSort() {
      const currentSort = this.options.find((order) => order.index === this.value);
      return currentSort ? currentSort.title : '';
    },
  },
  methods: {
    /**
     * Request the parent component to open this menu
     */
    toggleDropdown() {
      this.$emit('open-sub-menu', this.menuExpanded ? '' : MENU_KEY);
    },
    outClick(event) {
      if (this.menuExpanded && !this.$el.contains(event.target)) {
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
  template: '#vue-sort-menu',
};
