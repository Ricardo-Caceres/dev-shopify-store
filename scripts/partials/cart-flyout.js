((theme, $) => {
  const FLYOUT_SHOWN = 'is-shown';
  const SCROLL_LOCK = 'is-cart-flyout-open';

  class CartFlyout {
    constructor(container) {
      this._open = false;
      //this.panel = container.querySelector('.js-flyout-panel');
      this.focus_elements = [];
      document.addEventListener('click', this.checkBlur.bind(this));
    }

    get open() {
      return this._open;
    }

    set open(value) {
      this._open = value;
      document.body.classList.toggle(SCROLL_LOCK, value);
    }

    addFocusElement(element) {
      this.focus_elements.push(element);
    }
    removeFocusElement(element) {
      let index = this.focus_elements.indexOf(element);
      if (index > -1) {
        this.focus_elements.splice(index, 1);
      }
    }

    checkBlur(event) {
      console.log(this.focus_elements, event.target);
      // if (this.panel.contains(event.target)) {
      //   return;
      // }

      if (this.focus_elements.some(el => el.contains(event.target))) {
        return;
      }

      this.open = false;
    }
  }
  $(() => {
    //let flyout = document.querySelector('.js-cart-flyout');
    //let triggers = document.querySelectorAll('.js-cart-flyout-open');
    //new CartFlyout(flyout, triggers);
  });

  theme.CartFlyout = CartFlyout;
})(window.theme = window.theme || {}, jQuery);
