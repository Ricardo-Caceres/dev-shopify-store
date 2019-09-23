/**
 * BLOG FILTERS
 *
 * @description Handles filtering logic of blog articles
 * @namespace theme.blogFilters
 */

((theme, $) => {

  /**
   * Class representing blog filters.
   */
  class BlogFilters {

    /**
     * Creates an instance of BlogFilters.
     *
     * @constructs BlogFilters
     */
    constructor() {
      this._initializeHandlers();
    }

    _initializeHandlers() {
      $(document).on('change', '#tagFilter', function() {
        location.href = $(this).val();
      });
    }
  }

  // Global export
  theme.blogFilters = new BlogFilters();

})(window.theme = window.theme || {}, jQuery);
