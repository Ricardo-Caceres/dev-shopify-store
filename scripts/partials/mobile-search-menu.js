((theme, $) => {
  /**
   * A class to handle the opening and closing
   * of the mobile search menu in the header
   */
  class SearchMobileMenu {
    constructor(container) {
      this.container = container;
      this.input = container.querySelector('[name="q"]');
      const open = container.querySelector('.js-mobile-search-open');
      const closers = container.querySelectorAll('.js-mobile-search-close');

      open.addEventListener('click', event => {
        // event.preventDefault();
        this.open();
      });
      closers.forEach(close => close.addEventListener('click', this.close.bind(this)));
    }

    open() {
      this.container.classList.add('mobile-search-open');

      // Wait for CSS animation to complete before focusing
      setTimeout(() => { this.input.focus() }, 250);
    }

    close() {
      this.container.classList.remove('mobile-search-open');
    }
  }

  $(() => {
    const search_menu = document.querySelector('.js-mobile-container');
    if (search_menu) {
      new SearchMobileMenu(search_menu);
    }
  })
})(window.theme = window.theme || {}, jQuery);
