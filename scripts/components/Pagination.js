import intersectionObserverLoader from '../utilities/polyfills/intersectionObserver';

import '../../styles/components/_pagination.scss';

/**
 * A component to paginate content.
 */
export default {
  model: {
    prop: 'currentPage',
    event: 'change-page',
  },
  props: {
    /**
     * Content to paginate
     */
    content: {
      type: Array,
      required: true,
    },
    /**
     * Total items count
     */
    items: {
      type: Number,
      required: true,
    },
    /**
     * Page size
     */
    pageSize: {
      type: Number,
      required: true,
    },
    /**
     * Current page
     * V-model
     */
    currentPage: {
      type: Number,
      default: 1,
    },
    /**
     * Whether infinite scroll mode is enabled
     */
    infiniteEnabled: {
      type: Boolean,
      default: true,
    },
    /**
     * Whether infinite scroll mode has been activated
     */
    infiniteMode: {
      type: Boolean,
      default: false,
    },
    /**
     * Whether load more mode is enabled
     */
    loadMore: {
      type: Boolean,
      default: false,
    },
    /**
     * Intesection observer settings for infinite scroll mode
     */
    observerOptions: {
      type: Object,
      default() {
        return {
          rootMargin: '0px 0px 800px',
          threshold: 1.0,
        };
      },
    },
  },
  data() {
    return {
      infinite: this.infiniteMode,
      /**
       * Setup an observer that will trigger
       * if we get close to the bottom of
       * the element.
       * This will be used by the infinite
       * pagination mode to the next page
       */
      observer: intersectionObserverLoader
        .then((PolyfilledIntersectionObserver) => new PolyfilledIntersectionObserver((event) => {
          if (event[0].isIntersecting) {
            this.next();
          }
        }, this.observerOptions)),
    };
  },
  computed: {
    /**
     * The total number of items that are on the pages previous to the current one
     *
     * @returns {number} Current offset
     */
    currentOffset() {
      return (this.currentPage - 1) * this.pageSize;
    },
    /**
     * Check if the current page is the first page
     *
     * @returns {boolean} True if the current page is the first page
     */
    isFirstPage() {
      return this.currentPage === 1;
    },
    /**
     * Check if the current page is the last page
     *
     * @returns {boolean} True if the current page is the last page
     */
    isLastPage() {
      return this.currentPage === this.pages;
    },
    /**
     * The number of pages
     *
     * @returns {number} Number of pages
     */
    pages() {
      return Math.ceil(this.items / this.pageSize);
    },
    /**
     * Get paginated content
     *
     * @returns {Array} Paginated content
     */
    paginatedContent() {
      const start = this.isInfinite ? 0 : this.currentOffset;
      return this.content.slice(start, this.currentOffset + this.pageSize);
    },
    /**
     * Check if the infinite mode is actuve
     *
     * @returns {boolean} True if in load more mode or if infinite scroll mode is enabled and active
     */
    isInfinite() {
      return this.loadMore || (this.infiniteEnabled && this.infinite);
    },
  },
  watch: {
    /**
     * Toggle intersection observer with the infinite mode
     *
     * @param {boolean} isInfinite - True if infinite mode is actuve
     */
    isInfinite(isInfinite) {
      isInfinite ? this.setupScroll() : this.destroyScroll();
    },
  },
  /**
   * Setup the intersection observer if in infinite mode
   */
  mounted() {
    if (this.isInfinite) {
      this.setupScroll();
    }
  },
  /**
   * Destroy the intersection observer
   */
  destroyed() {
    this.destroyScroll();
    this.observer.then((observer) => observer.disconnect());
  },
  methods: {
    /**
     * Go to the previous page
     */
    previous() {
      this.setPage(this.currentPage - 1);
    },
    /**
     * Go to the next page
     */
    next() {
      this.setPage(this.currentPage + 1);
    },
    /**
     * Set new page
     *
     * @param {number} page - Page index
     */
    setPage(page) {
      this.$emit('change-page', Math.min(Math.max(page, 1), this.pages));
      if (!this.isInfinite) {
        window.scroll({
          top: this.$el.offsetTop - 150,
          behavior: 'smooth',
        });
      }
    },
    /**
     * Setup the scroll listener
     */
    setupScroll() {
      if (this.$refs.infiniteThreshold) {
        this.observer.then((observer) => observer.observe(this.$refs.infiniteThreshold));
      }
    },
    /**
     * Remove the scroll listener
     */
    destroyScroll() {
      if (this.$refs.infiniteThreshold) {
        this.observer.then((observer) => observer.unobserve(this.$refs.infiniteThreshold));
      }
    },
  },
  template: '#vue-pagination',
};
