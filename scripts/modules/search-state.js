((theme) => {
  /**
   * A single refinement for a facet.
   * Keep track of whether the refinement is
   * enabled or not, and toggle the refinement
   * approperiately
   */
  class Refinement {
    /**
     * @param {String} facet - The facet's name
     * @param {String} refinement - The refinement's name
     * @param {Boolean} refined - Whether this refinement should be initialled enabled
     * @param {SearchState} state - The main search state we can toggle the refinement on
     */
    constructor(facet, refinement, refined, state) {
      this.facet = facet;
      this.refinement = refinement;
      this._refined = refined;
      this.state = state;
    }

    get refined() {
      return this._refined;
    }

    set refined(value) {
      this._refined = value;

      this.state.toggleRefinement(this.facet, this.refinement, value);
    }
  }

  /**
   * The SearchState maintains page, index and facet refinement information
   * for use across Vue elements. Changes to the state are applied to Algolia's
   * helper library to perform queries.
   */
  class SearchState {
    constructor(search_client, default_index) {
      // Setup initial parameters that may have initial values in the URL
      let url_parameters = theme.utils.getURLParams();
      this._page = parseInt(url_parameters.page) - 1 || 0;
      this._index = url_parameters.sort || default_index;
      this.initial_facets = url_parameters.facets ? this.decodeInitialRefinements(url_parameters.facets) : {};

      this.filters = theme.collection_search_config?.filters;
      this.facets = [];

      // Get the facets for filtering and collection handle from the config
      let filter_facets = this.filters?.map(filter => filter.facet);
      let collection_handle = theme.collection_search_config?.collection;

      // Setup the helper
      this.helper = algoliasearchHelper(search_client, this.index, {
        facets: ['collections'],
        disjunctiveFacets: filter_facets
      });

      // Setup the initial search parameters
      this.helper.setQueryParameter('hitsPerPage', theme.settings.products_page_size);
      this.helper.addFacetRefinement('collections', collection_handle);

      // Perform an initial search to load facets and refinements
      this.helper.searchOnce({}).then(({content}) => {
        this.initFacets(content.disjunctiveFacets);
      });

      // Go through the list of initial facets from the URL bar
      // and apply them
      for (const facet in this.initial_facets) {
        this.initial_facets[facet].forEach(refinement => {
          this.helper.addDisjunctiveFacetRefinement(facet, refinement);
        })
      }

      // Set the initial page
      this.helper.setPage(this.page);
    }

    get index() {
      return this._index;
    }

    /**
     * Update the current search's index.
     * Resets the current page to 0.
     */
    set index(value) {
      if (this._index === value) {
        return;
      }

      this._index = value;
      this._page = 0;
      this.helper.setIndex(value);
      this.helper.search();
    }

    get page() {
      return this._page;
    }

    /**
     * Update the search's page
     */
    set page(value) {
      if (this._page === value) {
        return;
      }

      this._page = value;
      this.helper.setPage(value);
      this.helper.search();
    }

    /**
     * Take the stringified facet list from the URL param and generate an object
     * of applied facets
     * @param {String} facets - The stringified list of applied facets in the URL
     * @returns A mapping of facets to a list of applied refinements
     */
    decodeInitialRefinements(facets) {
      return facets.split(':').reduce((accumulated_facets, current_facet) => {
        let facet_parts = current_facet.split('=');
        accumulated_facets[facet_parts[0]] = facet_parts[1].split(',');

        return accumulated_facets;
      }, {});
    }

    /**
     * Zip the list of facets returned by Algolia with our own list of facets.
     * We get the full list of facets that are valid for the current collection
     * from Algolia, but we must add the title to as defined with blocks in
     * the Shopify section.
     * @param {[Object]} facets - Facets for filtering as returned by Algolia
     */
    initFacets(facets) {
      this.facets = this.filters?.reduce((acc, cur) => {
        let algolia_facet = facets.find(facet => facet.name === cur.facet);

        if (algolia_facet) {
          acc.push({
            facet: cur.facet,
            title: cur.title,
            refinements: Object.keys(algolia_facet.data).map(refinement => {
              // Check the initially applied facets to see if this refinement should be applied initially
              let refined = this.initial_facets[cur.facet] && this.initial_facets[cur.facet].indexOf(refinement) > -1;
              return new Refinement(cur.facet, refinement, refined, this)
            })
          });
        }
        return acc;
      }, []);
    }

    /**
     * Toggle a facet refinement
     * @param {String} facet - The facet's name
     * @param {String} refinement - The refinement to apply
     * @param {Boolean} refined - Whether or not to apply the refinement
     */
    toggleRefinement(facet, refinement, refined) {
      if (refined) {
        this.helper.addDisjunctiveFacetRefinement(facet, refinement);
      } else {
        this.helper.removeDisjunctiveFacetRefinement(facet, refinement);
      }

      this._page = 0;
      this.helper.search();
    }
  }
  theme.SearchState = SearchState;
})(window.theme = window.theme || {});
