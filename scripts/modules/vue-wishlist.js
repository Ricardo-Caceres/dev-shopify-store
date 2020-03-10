((theme, Vue, $) => {
  function init() {
    if (!theme.shopify_customer) {
      return;
    }

    const WISHLIST_ENDPOINT = '/apps/meat-me/customer_metafield';
    const WISHLIST_NAMESPACE = 'wishlist';
    const WISHLIST_KEY = 'favorites'

    /**
     * A Vue app to maintain the customer's list of favorites
     */
    theme.wishlist = new Vue({
      data: {
        wishlist: theme.shopify_customer.favorites ? theme.shopify_customer.favorites.split(',') : [],
        customer_id: theme.shopify_customer.id
      },
      methods: {
        /**
         * Add a product to favorites
         * @param {String} product_handle - Product to add
         */
        addProduct(product_handle) {
          if (this.wishlist.indexOf(product_handle) >= 0 || !product_handle) {
            return;
          }

          this.wishlist.push(product_handle);
          this.updateFavorites();
        },
        /**
         * Remove a product from favorites
         * @param {String} product_handle - Product to remove
         */
        removeProduct(product_handle) {
          this.wishlist.splice(this.wishlist.indexOf(product_handle), 1);
          this.updateFavorites();
        },
        /**
         * Update the customer's list of favorites
         */
        updateFavorites() {
          let data = {
            customer_id: this.customer_id,
            namespace: WISHLIST_NAMESPACE,
            key: WISHLIST_KEY,
            content: this.wishlist.join(',')
          };

          return $.ajax({
            url: WISHLIST_ENDPOINT,
            type: 'POST',
            data: data
          });
        }
      }
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
