((theme, $) => {
  const SCROLL_LOCK = 'is-cart-flyout-open';

  /**
   * A directive to register a element with a cart flyout
   */
  Vue.directive('flyout-focus', {
    bind (el, binding, vnode) {
      vnode.context[binding.expression].addFocusElement(el);
    },
    unbind (el) {
      vnode.context[binding.expression].removeFocusElement(el);
    },
  });

  /**
   * The cart flyout class manages the open state
   * of the flyout and hides the flyout when a click
   * is registered outside of the flyout.
   * It also toggles a class on the main body element.
   * This class will not modify the flyout, a Vue instance
   * should bind to the "open" property.
   * Since all click events on the page will trigger a check
   * to close the flyout, Vue instances should register elements
   * to be excluded from this check. This can be accomplished by
   * adding the 'v-flyout-focus="*"' directive to flyout elements,
   * where "*" is the Vue instance's copy of the flyout.
   */
  class CartFlyout {
    constructor() {
      this._open = false;
      this.focus_elements = [];
      document.addEventListener('click', this.checkBlur.bind(this));
    }

    get open() {
      return this._open;
    }

    set open(value) {
      this._open = value;
      document.body.classList.toggle(SCROLL_LOCK, value);
      const openCart = document.querySelector('.vue-cart-subtotal-app a');
      openCart.addEventListener('click', () => {
        window.location.href = '/cart';
      })
    }

    /**
     * Add an element to be excluded from the click
     * anywhere to close lookup
     * @param {Node} element - Element to be excluded
     */
    addFocusElement(element) {
      this.focus_elements.push(element);
    }

    /**
     * Remove an element that was excluded from the click
     * anywhere to close lookup
     * @param {Node} element - Element to be included
     */
    removeFocusElement(element) {
      let index = this.focus_elements.indexOf(element);
      if (index > -1) {
        this.focus_elements.splice(index, 1);
      }
    }

    /**
     * Check if the current event is outside an excluded element
     * and close the flyout
     * @param {Event} event - The click event
     */
    checkBlur(event) {
      if (this.focus_elements.some(el => el.contains(event.target))) {
        return;
      }

      this.open = false;
    }
  }

  theme.CartFlyout = CartFlyout;
})(window.theme = window.theme || {}, jQuery);
