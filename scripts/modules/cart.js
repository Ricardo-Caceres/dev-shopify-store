/**
 * CART LIBRARY
 *
 * @description Handles the Shopify cart interactions.
 * @namespace theme.cart
 */

((theme, $) => {

  /**
   * Class representing the cart.
   */
  class Cart {

    /**
     * Creates an instance of Cart.
     *
     * @param {object} [cart] - A cart object to use. Passing this argument will avoid an AJAX call to the Shopify API.
     * @constructs Cart
     * @memberof Cart
     */
    constructor(cart) {
      this.content = cart || {};
      this._queue = $.when();

      // If no cart is passed, fetch it.
      if (!cart) {
        this.fetch();
      }
    }

    // ------------------------------
    //  Getters and Setters
    // ------------------------------

    /**
     * The cart object.<br><br>
     * @example
     * // Get the cart object
     * theme.cart.content
     *
     * @type {object}
     * @fires Cart:set
     * @memberof Cart
     */
    get content() {
      return this._object;
    }

    set content(cart) {
      let new_cart = cart || this._object;

      this._updatePrices(new_cart);

      // The Cart class uses a private variable to keep track of the cart content.
      this._object = new_cart;

      /**
       * The cart has been updated.
       * The event is attached to the document element.<br><br>
       *
       * @event Cart:set
       * @property {object} cart - The cart object.
       * @memberof Cart
       * @example
       * $(document).on('Cart:set', function(event, cart) {});
       */
      $(document).trigger('Cart:set', this.content);
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Queries the Shopify API to refresh the cart.<br>
     * Calling this function will update the cart object.
     *
     * @param {object} [options] - Properties to change the behaviour of fetch()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:fetch
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * theme.cart.fetch();
     */
    fetch({ silent = false } = {}) {
      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart.js',
          type: 'GET',
          dataType: 'json'
        })
          .done((cart) => {
            this.content = cart;

            if (!silent) {
              /**
               * The cart has been fetched.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:fetch
               * @property {object} cart - The cart object.
               * @memberof Cart
               * @example
               * $(document).on('Cart:fetch', function(event, cart) {});
               */
              $(document).trigger('Cart:fetch', this.content);
            }
          })
          .fail((resp) => {
            console.error('Cart.fetch: Failed getting the cart.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });

      return this._queue;
    }

    /**
     * Adds an item to cart.
     *
     * @param {(object|number)} item - The item id or item object to add.
     * @param {number} item.id - The id of the variant to add.
     * @param {number} [item.quantity=1] - Quantity to add, defaults to 1.
     * @param {object} [options] - Properties to augment the behaviour of add()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:add
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Adds 1 of item 1234567 to the cart.
     * theme.cart.add(1234567);
     */
    add(item, { silent = false } = {}) {
      if (!item) {
        console.warn('Cart.add: No item was passed.');
        return $.when();
      }

      // Set up the object if only an id is passed.
      if (typeof item != 'object') {
        item = {
          id: item
        }
      }

      // Default the quantity to 1 if none is passed.
      item.quantity = item.quantity || 1;

      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart/add.js',
          data: item,
          type: 'POST',
          dataType: 'json'
        })
          .done((item) => {
            // Refresh the cart
            this.fetch({ silent: silent });

            if (!silent) {
              /**
               * An item has been added to cart.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:add
               * @property {object} item - The item added to cart.
               * @memberof Cart
               * @example
               * $(document).on('Cart:add', function(event, item) {});
               */
              $(document).trigger('Cart:add', item);
            }
          })
          .fail((resp) => {
            console.error('Cart.add: Failed adding to the cart.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });

      return this._queue;
    }

    /**
     * Updates an item in the cart.
     *
     * @param {(object|object[]|number|number[])} items - The item id, id array, item object or object array to update.
     * @param {number} items.id - The id of the variant to update.
     * @param {number} [items.quantity=1] - Quantity to add, defaults to 1.
     * @param {object} [options] - Properties to augment the behaviour of update()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:update
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Updated item 1234567's quantity to 5
     * theme.cart.update({ id: 1234567, quantity: 5 });
     *
     * // Updated item 1234567's quantity to 5 and item 7654321's quantity to 1
     * theme.cart.update([{ id: 1234567, quantity: 5 }, 7654321]);
     */
    update(items, { silent = false } = {}) {
      if (!items) {
        console.warn('Cart.update: No item was passed.');
        return $.when();
      }

      let data = {};

      /**
       * Internal function to convert items to the proper format for Shopify's update API call.
       *
       * @param {object} data - The data object to add the key/value pair to.
       * @param {(object|number)} item - The item id or item object to format.
       * @private
       */
      const _addUpdateItem = (item) => {
        // Set up the object if only an id is passed.
        if (typeof item === 'object') {
          if (!item.id) {
            console.warn('Cart.update: No id was passed with the product object.');
            return $.when();
          }
          data[item.id] = (item.quantity || item.quantity === 0) ? item.quantity : 1;
        } else {
          data[item] = 1;
        }
      }

      if (Array.isArray(items)) {
        items.forEach(item => {
          _addUpdateItem(item);
        });
      } else {
        _addUpdateItem(items);
      }

      // If data is empty, return empty promise
      if (!Object.keys(data).length) {
        return $.when();
      }

      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart/update.js',
          data: { updates: data },
          type: 'POST',
          dataType: 'json'
        })
          .done((cart) => {
            // Refresh the cart
            this.content = cart;

            if (!silent) {
              /**
               * An item in the cart has been updated.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:update
               * @property {object} cart - The cart object.
               * @property {object} item - The item changed.
               * @memberof Cart
               * @example
               * $(document).on('Cart:update', function(event, cart, item) {});
               */
              $(document).trigger('Cart:update', [cart, items]);
            }
          })
          .fail((resp) => {
            console.error('Cart.update: Failed updating a cart item.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });

      return this._queue;
    }

    /**
     * Change an item in the cart.
     *
     * @param {(object|number)} item - The item id or item object to update.
     * @param {number} item.id - The id of the variant to update.
     * @param {number} [item.quantity=1] - Quantity to add, defaults to 1.
     * @param {object} [options] - Properties to augment the behaviour of change()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:change
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Changes item 1234567's quantity to 2
     * theme.cart.change({ id: 1234567, quantity: 2 });
     */
    change(item, { silent = false } = {}) {
      if (!item) {
        console.warn('Cart.change: No item was passed.');
        return $.when();
      }

      // Set up the object if only an id is passed.
      if (typeof item != 'object') {
        item = {
          id: item,
          quantity: 1
        }
      }

      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart/change.js',
          data: item,
          type: 'POST',
          dataType: 'json'
        })
          .done((cart) => {
            // Refresh the cart
            this.content = cart;

            if (!silent) {
              /**
               * An item in the cart's quantity has been changed.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:change
               * @property {object} cart - The cart object.
               * @property {object} item - The item changed.
               * @memberof Cart
               * @example
               * $(document).on('Cart:change', function(event, cart, item) {});
               */
              $(document).trigger('Cart:change', [cart, item]);
            }
          })
          .fail((resp) => {
            console.error('Cart.change: Failed changing a cart quantity.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });
      return this._queue;
    }

    /**
     * Updates an item in the cart.
     *
     * @param {(object|object[]|number|number[])} item - The item id, id array, item object or object array to remove.
     * @param {object} [options] - Properties to augment the behaviour of remove()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Removes item 1234567 from the cart
     * theme.cart.remove(1234567);
     */
    remove(items, { silent = false } = {}) {
      if (!items) {
        console.warn('Cart.remove: No item was passed.');
        return $.when();
      }

      // Create an array of items with quantity 0 and feed to the update function.
      let remove_items = [];

      if (Array.isArray(items)) {
        items.forEach(item => {
          remove_items.push({ id: (typeof item === 'object' ? item.id : item), quantity: 0 });
        });
      } else {
        remove_items.push({ id: (typeof items === 'object' ? items.id : items), quantity: 0 });
      }

      return this.update(remove_items, { silent: silent });
    }

    /**
     * Empty the cart.
     *
     * @param {object} [options] - Properties to augment the behaviour of clear()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:clear
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * theme.cart.clear();
     */
    clear({ silent = false } = {}) {
      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart/clear.js',
          type: 'POST',
          dataType: 'json'
        })
          .done((cart) => {
            // Refresh the cart
            this.content = cart;

            if (!silent) {
              /**
               * The cart has been cleared.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:clear
               * @property {object} cart - The cart object.
               * @memberof Cart
               * @example
               * $(document).on('Cart:clear', function(event, cart) {});
               */
              $(document).trigger('Cart:clear', cart);
            }
          })
          .fail((resp) => {
            console.error('Cart.clear: Failed clearing the cart.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });

      return this._queue;
    }

    /**
     * Updates an attribute in the cart.
     *
     * @param {object} attributes - The attribute(s) to update.
     * @param {object} [options] - The options to pass
     * @param {boolean} [options.no_overwrite=false] - Option to skip setting attributes if they are already set.
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @fires Cart:attributeUpdate
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Update the language attribute to 'fr' and currency to CAD
     * theme.cart.updateAttributes({ langauge: 'fr', currency: 'CAD' });
     *
     * // Update the language attribute to 'fr' but don't overwrite if already set
     * theme.cart.updateAttributes({ langauge: 'fr' }, { no_overwrite: true });
     */
    updateAttributes(attributes, { no_overwrite = false, silent = false } = {}) {
      if (!attributes) {
        console.warn('Cart.updateAttribute: No attributes were passed.');
        return $.when();
      }

      let data = {};

      // If we don't overwrite, only add attributes that are not set in cart
      if (no_overwrite) {
        for (let key of Object.keys(attributes)) {
          if (!this.content.attributes[key]) {
            data[key] = attributes[key]
          }
        }
      } else {
        data = attributes;
      }

      // If data is empty, return empty promise
      if (!Object.keys(data).length) {
        return $.when();
      }

      this._queue = this._queue.then(() => {
        return $.ajax({
          url: '/cart/update.js',
          data: { attributes: data },
          type: 'POST',
          dataType: 'json'
        })
          .done((cart) => {
            // Refresh the cart
            this.content = cart;

            if (!silent) {
              /**
               * An item in the cart has been updated.
               * The event is attached to the document element.<br><br>
               *
               * @event Cart:attributeUpdate
               * @property {object} cart - The cart object.
               * @property {object} attributes - The attributes changed.
               * @memberof Cart
               * @example
               * $(document).on('Cart:attributeUpdate', function(event, cart, attributes) {});
               */
              $(document).trigger('Cart:update', [cart, data]);
            }
          })
          .fail((resp) => {
            console.error('Cart.attributeUpdate: Failed updating a cart attribute.', resp);
            console.warn('Clearing the theme.cart._queue object');
            this._queue = $.when();
          });
      });

      return this._queue;
    }

    /**
     * Clears all or specific attributes in the cart.
     *
     * @param {(string|string[])} [attributes] - The attribute(s) to clear. If none are passed, all will be cleared.
     * @param {object} [options] - Properties to augment the behaviour of clearAttributes()
     * @param {Boolean} [options.silent=false] - With silent enabled events will not be triggered
     * @returns {Promise} The AJAX call to Shopify's cart API.
     * @memberof Cart
     * @example
     * // Clears all cart attributes
     * theme.cart.clearAttributes();
     *
     * // Only clears the language attribute
     * theme.cart.clearAttributes('language');
     *
     * // Clears the language and currency attributes
     * theme.cart.clearAttributes(['language', 'currency']);
     */
    clearAttributes(attributes, { silent = false } = {}) {
      let cleared_attributes = {};

      // If no attributes are passed, use all cart attributes to clear
      const attribute_keys = attributes !== undefined ? [].concat(attributes || []) : Object.keys(theme.cart.content.attributes);

      for (let key of attribute_keys) {
        cleared_attributes[key] = '';
      }

      return this.updateAttributes(cleared_attributes, { silent: silent });
    }

    /**
     * Update a cart's custom prices
     */
    _updatePrices(cart) {
      if (!cart.items) {
        cart.display_subtotal = 0;
        return;
      }

      // Calculate a subtotal of all the line items' display prices
      cart.display_subtotal = cart.items.reduce((acc, cur) => {
        let display_subtotal = parseInt(cur.properties && cur.properties._display_price);
        if (isNaN(display_subtotal)) {
          return acc + cur.price * cur.quantity;
        }
        return acc + display_subtotal * cur.quantity;
      }, 0);
    }
  }

  // Global export
  // Uses the cart information stored by the global object if available
  theme.cart = new Cart(theme.cart || null);

})(window.theme = window.theme || {}, jQuery);
