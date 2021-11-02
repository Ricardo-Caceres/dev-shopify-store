((theme, $) => {
  /**
   * Bind to product ATC forms to submit
   * cart add requests over Ajax
   */

  /**
   * Gather product data from a form
   * and add it to cart
   * @param {Event} event - Form submit event
   */
  function submitProduct(event) {
    event.preventDefault();
    let form_data_array = $(this).serializeArray();
    let form_data = form_data_array.reduce((acc, cur) => {
      acc[cur.name] = cur.value;
      return acc;
    }, {});

    if (theme.shopify_customer) {
      form_data['properties[_customer]'] = 'logged_in';
    }

    theme.cart.add(form_data).always(() => {
      if (form_data.is_cart_flyout_off) {
       return theme.cart_flyout.open = false
      }
      return theme.cart_flyout.open = true;
    });
  }

  /**
   * Bind the submit event on a product's form
   * @param {Node} form - The ATC form
   */
  function productAtc(form) {
    form.addEventListener('submit', submitProduct);
  }

  function init() {
    document.querySelectorAll('.js-product-form').forEach(form =>
      productAtc(form)
    );
  }

  theme.productAtc = productAtc;

  $(init);
})(window.theme = window.theme || {}, jQuery);
