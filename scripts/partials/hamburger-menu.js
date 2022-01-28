((theme, $) => {
  const SCROLL_LOCK = 'is-mega-menu-open';
  /**
   * A menu class represents a menu system with its flyout
   * and an optional parent
   */
  class Menu {
    /**
     * @param {Node} flyout - The flyout for this menu
     * @param {Node} menu - The menu's element
     */
    constructor(flyout, menu) {
      this.flyout = flyout;
      this.parent = menu.closest('.js-menu');
    }

    /**
     * Open or close this flyout menu
     * @param {boolean} open - Whether to open this menu or not
     */
    toggleFlyout(open) {
      this.flyout.classList.toggle('is-open', open);
      if (this.parent) {
        this.parent.classList.toggle('is-child-open', open);
      }
      // This event is captured in the vue-trade-header component to close the trade menu popup on megamenu open
      if (this.flyout.classList.contains("is-open")) {
        document.body.classList.add(SCROLL_LOCK)
        const event = new CustomEvent('close-trade-popup');
        document.dispatchEvent(event);
      } else {
        document.body.classList.remove(SCROLL_LOCK)
      }
    }
  }

  /**
   * A HamburgerMenu represents a set of nested flyout
   * menus with their controls to open and close them.
   * A menu starts with a '.js-menu-container' element and
   * has a '.js-menu' element for its flyout. A menu can have
   * '.js-menu-action' elements to open or close the flyout on
   * click. For nesting purposes, '.js-menu' and '.js-menu-action'
   * elements belong to their first ancestor with the
   * '.js-menu-container' class.
   */
  class HamburgerMenu {
    /**
     * @param {Node} container - The main container for the main hamburger menu
     */
    constructor(container) {
      const actions = container.querySelectorAll('.js-menu-action');
      const flyouts = container.querySelectorAll('.js-menu');
      let currentWindowWidth = window.innerWidth;

      // Create the menus for each flyout
      this.menus = Array.from(flyouts).map(flyout => {
        const menu = flyout.closest('.js-menu-container');
        menu.menu = new Menu(flyout, menu);
        return menu.menu;
      });

      // Bind all the actions
      actions.forEach(element => {
        const menu = element.closest('.js-menu-container');
        switch(element.dataset.menuAction) {
          case 'open':
            this.bindToggleAction(element, menu.menu, true);
            break;
          case 'close':
            this.bindToggleAction(element, menu.menu, false);
            break;
          case 'close-all':
            this.bindCloseAll(element);
            break;
          case 'toggle':
            this.bindToggleAction(element, menu.menu);
            break;
        }
      });

      document.body.addEventListener('click', (event) => {
        if (!container.contains(event.target)) {
          this.closeAll();
        }
      });

      // TODO: Add debounce
      window.addEventListener('resize', () => {
        if (window.innerWidth !== currentWindowWidth) { // only close if an actual resize occurred
          this.closeAll()
          currentWindowWidth = window.innerWidth
        }
      });
    }

    /**
     * Add a click listener to open or close a menu
     * @param {Node} element - The element that will be clicked
     * @param {Menu} menu - The menu to open or close
     * @param {Boolean} open - Whether to open or close the menu
     */
    bindToggleAction(element, menu, open) {
      element.addEventListener('click', menu.toggleFlyout.bind(menu, open));
    }

    /**
     * Close all the menus when an element is clicked
     * @param {Node} element - Element that will be clicked
     */
    bindCloseAll(element) {
      element.addEventListener('click', this.closeAll.bind(this));
    }

    /**
     * Close all menus
     */
    closeAll() {
      this.menus.forEach(menu => menu.toggleFlyout(false));
    }
  }

  $(() => {
    document.querySelectorAll('.js-main-menu').forEach(menu => new HamburgerMenu(menu));
  });
})(window.theme = window.theme || {}, jQuery);
