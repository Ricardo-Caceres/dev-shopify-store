((theme, Vue, $) => {
  function init() {
    if (!theme.shopify_customer) {
      return;
    }

    const WISHLIST_ENDPOINT = '/apps/meat-me/customer_metafield';
    const WISHLIST_NAMESPACE = 'wishlist';
    const WISHLIST_KEY = 'favorites'

    theme.wishlist = new Vue({
      data: {
        wishlist: theme.shopify_customer.favorites ? theme.shopify_customer.favorites.split(',') : [],
        customer_id: theme.shopify_customer.id
      },
      methods: {
        addProduct(product_handle) {
          if (this.wishlist.indexOf(product_handle) >= 0) {
            return;
          }

          this.wishlist.push(product_handle);
          this.updateFavorites();
        },
        removeProduct(product_handle) {
          this.wishlist.splice(this.wishlist.indexOf(product_handle), 1);
          this.updateFavorites();
        },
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
