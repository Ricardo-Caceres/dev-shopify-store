((theme, $) => {
  class CartFlyout {
    constructor(container, triggers) {
      this.container = container;

      const close = container.querySelector('.js-close-flyout');

      close.addEventListener('click', this.close.bind(this));

      triggers.forEach(trigger =>
        trigger.addEventListener(trigger.dataset.triggerEvent, event => {
          event.preventDefault();
          this.open();
        })
      );

    }

    close() {
      this.container.classList.remove('is-shown');
    }

    open() {
      this.container.classList.add('is-shown');
    }
  }
  $(() => {
    let flyout = document.querySelector('.js-cart-flyout');
    let triggers = document.querySelectorAll('.js-cart-flyout-open');
    new CartFlyout(flyout, triggers);
  });
})(window.theme = window.theme || {}, jQuery);
