import { load } from './utilities/vue';
import NostoSlider from './components/nosto-slider';

const DEFAULT_INDEX = theme.algolia_config.prefix + 'products';
const searchClient = algoliasearch(theme.algolia_config.id, theme.algolia_config.key);
const search_state = new theme.SearchState(searchClient, DEFAULT_INDEX);

/**
 * Create the vue instance for the collection page
 * tiles and pagination
 */
const collectionResults = {
  name: 'collection',
  data: {
    handle: theme.collection_search_config?.collection,
    infinite: false,
    hits: [],
    hits_count: -1,
    nbPages: 0,
    sort_orders: theme.collection_search_config?.sort_orders,
    sort_open: false,
    filters_open: false,
    subcollections_open: window.innerWidth >= 720 ? true : false,
    filters_active: false,
    filters_flyout_open: false,
    algolia_facets: [],
    search_state
  },
  components: {
    NostoSlider,
  },
  computed: {
    page: {
      get() {
        return search_state.page + 1;
      },
      set(value) {
        search_state.page = value - 1;
      }
    },
    index: {
      get() {
        return search_state.index;
      },
      set(value) {
        search_state.index = value;
      }
    },
    facets() {
      return this.search_state.facets;
    },
    selected_sort_title() {
      let current_sort = this.sort_orders.find(sort => sort.index === this.index);
      return current_sort ? current_sort.title : '';
    }
  },
  created() {
    // Setup trottled functions
    this.trottledScrollCheck = $.throttle(250, this.checkScroll);
    this.trottledURLParamUpdate = $.throttle(250, this.updateParams);

    if ("named_tags.class" in this.search_state.initial_facets) { // check if collection is loaded with filters in url params
      this.filters_active = true;
    }

    this.search_state.helper.on('result', (event) => {
      if (event.results.page === 0 || !this.infinite) {
        this.scrollIntoView();
        this.hits = event.results.hits;
      } else {
        this.hits = this.hits.concat(event.results.hits);
      }

      this.hits_count = event.results.nbHits;
      this.nbPages = event.results.nbPages;
    });

    this.search_state.helper.on('change', this.trottledURLParamUpdate.bind(this));

    // Trigger the search
    this.search_state.helper.search();
  },
  mounted() {
    this.id = this._uid;
    this.$scroll_target = $('html, body');
  },
  updated() {
    // Update the lazy load instance to
    // lazy load the product tile images
    this.$nextTick(function () {
      theme.lazy_load_instance.update();
    });
  },
  methods: {
    next() {
      this.goToPage(this.page + 1);
    },
    previous() {
      this.goToPage(this.page - 1);
    },
    /**
     * Set a new page to trigger a search
     * @param {Number} page - New page
     */
    goToPage(page) {
      this.page = theme.utils.coerce(page, 1, this.nbPages);
    },
    viewAll() {
      this.togglePagination(true);
    },
    paginate() {
      this.togglePagination(false);
    },
    /**
     * Set pagination mode and page to trigger a search
     * @param {Boolean} infinite - Whether infinite mode should be enabled
     */
    togglePagination(infinite) {
      this.infinite = infinite;
      this.page = 1;
    },
    /**
     * Check if the user's scrolled past the threshold
     * and load the next page
     */
    checkScroll() {
      if ((window.pageYOffset + window.innerHeight) > (this.$el.offsetTop + this.$el.offsetHeight - 800)) {
        this.next();
      }
    },
    /**
     * Update the URL parameters for the current search
     */
    updateParams() {
      theme.utils.setURLParams(this.routingParams(), {
        clear: true
      });
    },
    /**
     * Scroll the main container into view
     */
    scrollIntoView() {
      let top = this.$el.offsetTop;

      if ((window.pageYOffset - top) > window.innerHeight) {
        this.$scroll_target.animate({
          scrollTop: top - 200
        }, 400);
      }
    },
    /**
     * Compute the current URL parameters as
     * an object
     */
    routingParams() {
      let params = {};

      if (this.index !== DEFAULT_INDEX) {
        params.sort = this.index;
      }

      if (!this.infinite && this.page > 1) {
        params.page = this.page;
      }

      let applied_facets = this.facets.reduce((accumulated_facets, current_facet) => {
        let applied_refinements = current_facet.refinements.reduce((accumulated_refinements, current_refinement) => {
          if (current_refinement.refined) {
            accumulated_refinements.push(encodeURIComponent(current_refinement.refinement));
          }
          return accumulated_refinements;
        }, []);

        if (applied_refinements.length > 0) {
          accumulated_facets.push(`${encodeURIComponent(current_facet.facet)}=${applied_refinements.join(',')}`)
        }

        return accumulated_facets;
      }, []);

      if (applied_facets.length > 0) {
        params.facets = applied_facets.join(':');
        this.filters_active = true;
      } else {
        this.filters_active = false;
      }

      return params;
    },
    toggleSubCollectionMenu() {
      if (this.subcollections_open) {
        this.subcollections_open = false;
      } else {
        this.subcollections_open = true;
        this.filters_open = false;
        this.sort_open = false;
      }
    },
    toggleFiltersMenu(filters_opened) {
      if (filters_opened) {
        this.filters_open = true;
        this.subcollections_open = false;
        this.sort_open = false;
      } else {
        this.filters_open = false;
      }
    },
    toggleSortMenu() {
      if (this.sort_open) {
        this.sort_open = false;
      } else {
        this.sort_open = true;
        this.filters_open = false;
        this.subcollections_open = false;
      }
    },
    openFiltersMobile() {
      this.filters_flyout_open = !this.filters_flyout_open;
    },
    closeFiltersMobile() {
      this.filters_flyout_open = false;
    },
    clearFilters() {
      document.querySelectorAll('.collection-toolbar .collection-facet__input').forEach(input => {
        if (input.checked) input.click();
      })
    },
    handleNostoSliderLoad(loadedSlider) {
      this.$refs[loadedSlider].classList.remove("is-hidden");
    }
  },
  watch: {
    infinite(value) {
      if (value) {
        document.addEventListener('scroll', this.trottledScrollCheck);
      } else {
        document.removeEventListener('scroll', this.trottledScrollCheck);
      }
    }
  }
}

/**
 * Creates a vue instance on the homepage, to allow the use of components
 */
 const homepageInstance = {
  name: 'homepageInstance',
  components: {
    NostoSlider,
  },
  methods: {
    handleNostoSliderLoad(loadedSlider) {
      this.$refs[loadedSlider].classList.remove("is-hidden");
    }
  },
}

/**
 * Creates a vue instance on the nosto pre-checkout page, to allow the use of vue components
 */
 const preCheckoutInstance = {
  name: 'preCheckoutInstance',
  components: {
    NostoSlider,
  },
  methods: {
    handleNostoSliderLoad(loadedSlider) {
      this.$refs[loadedSlider].classList.remove("is-hidden");
    }
  },
}

load({
  collectionResults: () => Promise.resolve(collectionResults),
  preCheckoutInstance: () => Promise.resolve(preCheckoutInstance),
  homepageInstance: () => Promise.resolve(homepageInstance)
});
