((theme, $) => {
  /**
   * A class to handle the opening and closing
   * of the main search menu in the header
   */
  class SearchMenu {
    constructor(container) {
      this.container = container;
      this.input = container.querySelector('.js-header-search');
      this.mobileInput = container.querySelector('.js-mobile-search');
      const openers = container.querySelectorAll('.js-search-open');
      const mobileOpen = container.querySelector('.js-mobile-search-open');
      const closers = container.querySelectorAll('.js-search-close');

      openers.forEach(open => {
        open.addEventListener('click', event => {
          event.preventDefault();
          this.open();
          setTimeout(() => {
            this.input.focus();
          }, 250);
        });
      });
      mobileOpen.addEventListener('click', event => {
        event.preventDefault();
        this.mobileOpen();
        setTimeout(() => {
          this.mobileInput.focus();
        }, 250);
      });
      closers.forEach(close => close.addEventListener('click', this.close.bind(this)));
    }

    open() {
      this.container.classList.add('is-search-open');
    }

    mobileOpen() {
      this.container.classList.add('mobile-search-open');
    }

    close() {
      this.input.value = ""
      this.container.classList.remove('is-search-open');
      this.container.classList.remove('mobile-search-open');
    }
  }

  $(() => {
    const search_menu = document.querySelector('.js-main-search');
    if (search_menu) {
      new SearchMenu(search_menu);
    }
  })
})(window.theme = window.theme || {}, jQuery);
