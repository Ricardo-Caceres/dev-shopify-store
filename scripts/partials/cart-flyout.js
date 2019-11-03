((theme, $) => {
  const FLYOUT_SHOWN = 'is-shown';
  const SCROLL_LOCK = 'is-cart-flyout-open';

  class CartFlyout {
    constructor(container, triggers) {
      this.container = container;
      this.panel = container.querySelector('.js-flyout-panel');
      this.triggers = Array.from(triggers);

      const closers = container.querySelectorAll('.js-close-flyout');
      closers.forEach(close => close.addEventListener('click', this.close.bind(this)));

      this.triggers.forEach(trigger =>
        trigger.addEventListener(trigger.dataset.triggerEvent, event => {
          event.preventDefault();
          this.open();
        })
      );

      document.addEventListener('click', this.checkBlur.bind(this));
    }

    close() {
      this.container.classList.remove(FLYOUT_SHOWN);
      document.body.classList.remove(SCROLL_LOCK);
    }

    open() {
      this.container.classList.add(FLYOUT_SHOWN);
      document.body.classList.add(SCROLL_LOCK);
    }

    checkBlur(event) {
      if (this.panel.contains(event.target)) {
        return;
      }

      // Don't close if you click the open button
      if (this.triggers.some(trigger => trigger.contains(event.target))) {
        return;
      }

      this.close();
    }
  }
  $(() => {
    let flyout = document.querySelector('.js-cart-flyout');
    let triggers = document.querySelectorAll('.js-cart-flyout-open');
    new CartFlyout(flyout, triggers);
  });
})(window.theme = window.theme || {}, jQuery);
