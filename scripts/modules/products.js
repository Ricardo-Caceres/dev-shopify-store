/**
 * PRODUCTS
 *
 * @description Keeps track of all the products on the page
 * @namespace products
 */

((theme, $) => {
  /**
   * Class representing the products object.
   */
  class Products {

    /**
     * Creates an instance of Products.
     *
     * @param {object} [products] - An object of product objects with the handle as the key.
     * @constructs Products
     * @memberof Products
     */
    constructor(products) {
      this._list = products || {};
      this._yotpoLoaded = $.Deferred();
    }

    // ------------------------------
    //  Getters and Setters
    // ------------------------------

    /**
     * The product list object.<br><br>
     * @example
     * // Get the product list
     * theme.products.list
     *
     * @type {object}
     * @memberof Products
     */
    get list() {
      return this._list;
    }

    set list(cart) {
      // Don't allow the list to be overwritten
      return false;
    }


    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Update the product list.
     * If the product doesn't exist, it will be added.
     * If the product exists, it will be updated. Parameters would be updated, not replaced.
     *
     * @param {(object|object[])} products - Product, object of products or array of products to add to the list.
     * @fires Products:add
     * @fires Products:change
     * @memberof Products
     * @example
     * // Examples use the following list:
     * // {
     * //   product-a: { handle: 'product-a', title: 'Product A' },
     * //   product-b: { handle: 'product-b', title: 'Product B' }
     * // }
     *
     * // Add 1 product
     * theme.products.update({ handle: 'product-c', title: 'Product C' });
     *
     * // Add product array
     * theme.products.update([
     *   { handle: 'product-c', title: 'Product C' },
     *   { handle: 'product-d', title: 'Product D' }
     * ]);
     *
     * // Add multiple product object
     * theme.products.update({
     *   product-c: { handle: 'product-c', title: 'Product C' },
     *   product-d: { handle: 'product-d', title: 'Product D' }
     * });
     *
     * // If the product exists, it will update the passed parameters
     * // Will result in product a having the following structure:
     * // { handle: 'product-a', title: 'Product A', price: 1200 }
     * theme.products.update({ handle: 'product-a', price: 1200 });
     */
    update(products) {
      if (!products || typeof(products) !== 'object') {
        return false;
      }

      // Convert to array if single product is passed
      if (products.handle) {
        products = [products];
      } else if (!Array.isArray(products)) {
        // Convert object of products into array of products
        products = Object.keys(products).map(key => {
          return products[key];
        }).filter(product => {
          return product.handle;
        });
      }

      products.forEach(product => {
        if (product.handle) {
          // If the product doesn't exists, add it, otherwise update it
          if (!this._list[product.handle]) {
            this._list[product.handle] = product;

            /**
             * Products have been added to the global list.
             * The event is attached to the document element.<br><br>
             *
             * @event Products:add
             * @property {object} product_added - The added product
             * @memberof Products
             * @example
             * $(document).on('Products:add', function(event, product_added) {});
             */
            $(document).trigger('Products:add', product);
          } else {
            let product_updated = theme.utils.modifyObject(this._list[product.handle], product);
            this._list[product.handle] = product_updated;

            /**
             * Product has been updated on the global list.
             * The event is attached to the document element.<br><br>
             *
             * @event Products:update
             * @property {object} product_updated - The updated product
             * @memberof Products
             * @example
             * $(document).on('Products:update', function(event, product) {});
             */
            $(document).trigger('Products:update', product_updated);
          }
        }
      });
    }

    checkYotpo() {
      console.log('test')
      if(window.yotpo && window.yotpo.state === "ready") {
        return this._yotpoLoaded.resolve();
        console.log('itest');
      } else if (window.yotpo && window.yotpo.callbacks && window.yotpo.callbacks.ready) {
          window.yotpo.callbacks.ready.push(function() {
            this._yotpoLoaded.resolve();
          });
      } else {
          setTimeout(checkYotpo, 1000);
      }
    }
  }

  class productReviews {
    constructor() {
      this._yotpoLoaded = $.Deferred();

      this.checkYotpo();

      this._yotpoLoaded.then(() => {
        console.log('yotpo loaded');
        const username = document.querySelector('#yotpo_input_review_username');
        username.value = 'Hello';
      });
    }

    checkYotpo() {
      console.log('test')
      if(window.yotpo && window.yotpo.state === "ready") {
        this._yotpoLoaded.resolve();
        console.log('itest');
      } else if (window.yotpo && window.yotpo.callbacks && window.yotpo.callbacks.ready) {
        console.log('using calback');
        window.yotpo.callbacks.ready.push(this._yotpoLoaded.resolve);
      } else {
        setTimeout(this.checkYotpo.bind(this), 1000);
      }
    }
  }


  theme.productReviews = new productReviews();

  // Global export and initialization
  // Uses the products stored by the global object if available
  theme.products = new Products(theme.products && theme.products.list ? theme.products.list : {});

})(window.theme = window.theme || {}, jQuery);
