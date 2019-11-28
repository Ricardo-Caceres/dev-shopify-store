((theme, $) => {
  /**
   * A class to handle the opening and closing
   * of the main search menu in the header
   */
  class SearchMenu {
    constructor(container) {
      this.container = container;
      this.input = container.querySelector('[name="q"]');
      const open = container.querySelector('.js-search-open');
      const closers = container.querySelectorAll('.js-search-close');

      open.addEventListener('click', event => {
        event.preventDefault();
        this.open();
      });
      closers.forEach(close => close.addEventListener('click', this.close.bind(this)));
    }

    open() {
      this.container.classList.add('is-search-open');

      // Wait for CSS animation to complete before focusing
      setTimeout(() => { this.input.focus() }, 250);
    }

    close() {
      this.container.classList.remove('is-search-open');
    }
  }

  $(() => {
    const search_menu = document.querySelector('.js-main-search');
    if (search_menu) {
      new SearchMenu(search_menu);
    }
  })
})(window.theme = window.theme || {}, jQuery);
