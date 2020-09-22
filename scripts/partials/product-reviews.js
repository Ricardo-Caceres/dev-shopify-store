/**
 * PRODUCTS REVIEWS
 *
 * @description Keeps track of all the products on the page
 * @namespace ProductReviews
 */

((theme, $) => {
  /**
   * Class representing the products review objects.
   */

  class ProductReviews {
    constructor() {
      this._yotpoLoaded = $.Deferred();
      this.customer = theme.shopify_customer;

      this.checkYotpo();

      if(this.customer) {
        this._yotpoLoaded.then(() => {
          const username = document.querySelector('.js-product-reviews #yotpo_input_review_username');
          const email = document.querySelector('.js-product-reviews #yotpo_input_review_email');
          username.value = this.customer.name;
          email.value = this.customer.email;
        });
      }
    }

    checkYotpo() {
      if(window.yotpo && window.yotpo.state === "ready") {
        this._yotpoLoaded.resolve();
      } else if (window.yotpo && window.yotpo.callbacks && window.yotpo.callbacks.ready) {
        window.yotpo.callbacks.ready.push(this._yotpoLoaded.resolve);
      } else {
        setTimeout(this.checkYotpo.bind(this), 1000);
      }
    }
  }

  // Global export and initialization
  if (document.querySelector('.js-product-reviews')) {
    theme.ProductReviews = new ProductReviews();
  }

})(window.theme = window.theme || {}, jQuery);
