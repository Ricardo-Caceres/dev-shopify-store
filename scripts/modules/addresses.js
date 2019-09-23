/**
 * ADDRESS LIBRARY
 *
 * @description Utilities to modify and create addresses
 * @namespace addresses
 */
((theme, $) => {
  const SELECTORS = {
    managerContainer: '.js-customer-addresses', // Element containing all address elements
    addressList: '.js-customer-address-list', // Container for iterated address containers
    addressContainer: '.js-customer-address', // Container of a single address
    add: {
      addContainer: '.js-address-add-container', // Container for the add address form
      errors: '.js-add-form-errors' // Container for add address errors
    },
    address: {
      form: '.js-customer-address-form', // Container for an individual address' edit form
      errors: '.js-update-form-errors', // Container for an individual address' form errors
      display: '.js-customer-address-display', // Container of textual address information
      delete: '.js-address-delete', // Address' delete button
      edit: '.js-customer-address-edit', // Address' edit button
      cancel: '.js-customer-address-cancel', // Address' cancel button
      primaryIndicator: '.js-customer-address-primary-indicator' // Primary address indicator
    }
  };

  /**
   * Utilities to provide account address update and creation
   * operations with AJAX
   *
   * @class
   */
  class AddressUtils {
    /**
     * Update an address with its id and serialized information.
     * Use when you already have address information in a serialized form.
     * Usually used in conjuction with jQuery's serialize() function.
     *
     * @param {Number} address_id - The address's id
     * @param {String} serializedForm - Data to be submitted to the address creation endpoint in a serialized format
     * @memberOf AddressUtils
     * @returns {jQuery.Deferred} Response from the ajax request
     * @example
     * addressUtils.updateAddressRaw(address_id, $form.serialize());
     */
    updateAddressRaw(address_id, serializedForm) {
      if (!address_id) {
        console.warn('No address id was provided.');
        return $.when();
      }

      return $.ajax({
        url: '/account/addresses/' + address_id,
        data: serializedForm,
        type: 'POST',
        contentType: 'application/x-www-form-urlencoded'
      });
    }

    /**
     * Update address information for an address with a specifc id.
     * Default parameters set variables to simulate a form.
     *
     * @param {Number} address_id - The address's id
     * @param {Object} address_data - Address information
     * @param {String} address_data.default - Pass the string "on" to make primary address
     * @param {String} address_data.first_name - First name
     * @param {String} address_data.last_name - Last name
     * @param {String} address_data.company - Company name for the address
     * @param {String} address_data.address1 - Address line 1
     * @param {String} address_data.address2 - Address line 2
     * @param {String} address_data.city - City
     * @param {String} address_data.province - Province or State
     * @param {String} address_data.country - Country
     * @param {String} address_data.zip - Zip or postal code
     * @param {String} address_data.phone - Phone number
     * @param {Object} [form_options] - Additional form options
     * @param {String} [form_options.form_type="customer_address"] - The Shopify form type
     * @param {String} [form_options.utf8="✓"] - UTF8 check
     * @param {String} [form_options._method="put"] - Submission method
     * @memberOf AddressUtils
     * @returns {jQuery.Deferred} Response from the ajax request
     * @example
     * addressUtils.updateAddress(address_id, address);
     */
    updateAddress(address_id, address_data, { form_type = 'customer_address', utf8 = '✓', _method = 'put' } = {}) {
      let data = {
        form_type: form_type,
        utf8: utf8,
        address: address_data,
        _method: _method
      }

      return this.updateAddressRaw(address_id, $.param(data));
    }

    /**
     * Created an address with the address information serialized
     * Usually used in conjuction with jQuery's serialize() function.
     *
     * @param {String} serializedForm - Data to be submitted to the address creation endpoint in a serialized format
     * @memberOf AddressUtils
     * @returns {jQuery.Deferred} Response from the ajax request
     * @example
     * addressUtils.createAddressRaw($form.serialize());
     */
    createAddressRaw(serializedForm) {
      return $.ajax({
        url: '/account/addresses/',
        data: serializedForm,
        type: 'POST',
        contentType: 'application/x-www-form-urlencoded'
      });
    }

    /**
     * Create a new address with the supplied address information.
     * Default parameters simulate a form.
     *
     * @param {Object} address_data - Address information
     * @param {String} address_data.default - Pass the string "on" to make primary address
     * @param {String} address_data.first_name - First name
     * @param {String} address_data.last_name - Last name
     * @param {String} address_data.company - Company name for the address
     * @param {String} address_data.address1 - Address line 1
     * @param {String} address_data.address2 - Address line 2
     * @param {String} address_data.city - City
     * @param {String} address_data.province - Province or State
     * @param {String} address_data.country - Country
     * @param {String} address_data.zip - Zip or postal code
     * @param {String} address_data.phone - Phone number
     * @param {Object} [form_options] - Additional form options
     * @param {String} [form_options.form_type="customer_address"] - The Shopify form type
     * @param {String} [form_options.utf8="✓"] - UTF8 check
     * @memberOf AddressUtils
     * @returns {jQuery.Deferred} Response from the ajax request
     * @example
     * addressUtils.createAddress(address);
     */
    createAddress(address_data, { form_type = 'customer_address', utf8 = '✓' } = {}) {
      let data = {
        form_type: form_type,
        utf8: utf8,
        address: address_data
      }

      return this.createAddressRaw($.param(data));
    }

    /**
     * Delete an address by its id
     *
     * @param {Number|String} address_id - Address id to delete
     * @memberOf AddressUtils
     * @returns {jQuery.Deferred} Response from the ajax request
     * @example
     * addressUtils.deleteAddress(address_id);
     */
    deleteAddress(address_id) {
      return $.ajax({
        url: '/account/addresses/' + address_id,
        data: { _method: 'delete' },
        type: 'POST',
        contentType: 'application/x-www-form-urlencoded'
      });
    }
  }

  /**
   * A manager class to keep track of address and
   * add new addresses
   *
   * @class
   * @prop {jQuery} $container - The container encompassing all address elements
   * @prop {jQuery} $addressList - The element containing all individual address containers
   * @prop {Address[]} addresses - List of client addresses
   */
  class AddressManager {

    /**
     * @param {jQuery} $container - The container for all address elements
     * @contructs AddressManager
     * @example
     * let addressManager = new AddressManager($('js-customer-addresses'));
     */
    constructor($container) {
      this.$container = $container;
      this.$addressList = $(SELECTORS.addressList, $container);

      // Initialize an Address for each of the client's addresses
      this.addresses = $(SELECTORS.addressContainer, this.$addressList).get().reduce(function(acc, cur) {
        let new_address = new Address($(cur));
        acc[new_address.id] = new_address;
        return acc;
      }, {});

      // Initialize elements for the new address form
      this._initAddAddress();
    }

    /**
     * Initialize elements and listeners for a new address form
     * @private
     */
    _initAddAddress() {
      let $add_container = $(SELECTORS.add.addContainer, this.$container);
      let $form = $('form', $add_container);
      let $errorContainer = $(SELECTORS.add.errors, $add_container);

      new Shopify.CountryProvinceSelector('AddressCountry_new', 'AddressProvince_new', {hideElement: 'AddressProvinceContainer_new'});

      $form.on('submit', event => {
        event.preventDefault();

        theme.addressUtils.createAddressRaw($form.serialize())
          .done(response => {
            // reponse is a full html page that we will parse
            const $response = $(response);
            const errors = $(SELECTORS.add.errors, $response).html();

            // Copy any errors from the response
            if (errors) {
              $errorContainer.html(errors);
            } else {
              $errorContainer.empty();
            }

            this._addAddress($response);
          });
      });
    }

    /**
     * Extracts new address information from an address AJAX request and
     * creates the new address elements
     *
     * @param {jQuery} $address_reponse - A jQuery element (usually in shadow DOM) that contains reponse elements
     * @private
     */
    _addAddress($address_response) {
      let $container = $(SELECTORS.managerContainer, $address_response);
      $(SELECTORS.addressContainer, $container).each((index, element) => {
        let $element = $(element);

        // Determine if the address exists already, add the its element and
        // create the Address if it it new
        if (!(this.addresses[$element.data('address-id')])) {
          $element.appendTo(this.$addressList);
          let new_address = new Address($element);
          this.addresses[new_address.id] = new_address;
        }
      });
    }

    /**
     * Remove an address from the manager.
     *
     * @param {Number} address_id - The address' id
     */
    removeAddress(address_id) {
      delete this.addresses[address_id];
    }

    /**
     * Update the primary address, remove styling from
     * the old primary and setup the new one
     * @param {Address} address - Address to make primary
     */
    updatePrimary(address) {
      // Remove primary from the existing primary
      Object.values(this.addresses)
        .filter(address => address.primary)
        .forEach(address => address.removePrimary());

      // Make the new address primary
      address.makePrimary();
    }
  }

  /**
   * A single address with buttons to show/hide the edit form,
   * buttons to update and delete the address.
   * An Address also keeps track if it primary or becomes primary
   * and updates the AddressManager.
   *
   * @class
   * @prop {Number} id - The address id
   * @prop {jQuery} $addressContainer - The container for the displayed address information
   * @prop {jQuery} $primaryAddressInput - The checkbox to set this address as primary
   */
  class Address {

    /**
     * @param {jQuery} $container - The container of all elements for this address
     * @constructs Address
     */
    constructor($container) {
      this.id = $container.data('address-id');

      let $formContainer = $(SELECTORS.address.form, $container);
      let $form = $('form', $formContainer);
      let $errorContainer = $(SELECTORS.address.errors, $form);

      this.$addressContainer = $(SELECTORS.address.display, $container);
      this.$primaryAddressInput = $('#address_default_' + this.id, $form);
      this._primary = !!$container.data('primary');

      new Shopify.CountryProvinceSelector('AddressCountry_' + this.id, 'AddressProvince_' + this.id, {hideElement: 'AddressProvinceContainer_' + this.id});

      $form.on('submit', event => {
        event.preventDefault();

        theme.addressUtils.updateAddressRaw(this.id, $form.serialize())
          .done(response => {
            // Extract error and new address information for this address from the response
            const $response = $(response);
            const $response_container = $(`${SELECTORS.addressContainer}[data-address-id="${this.id}"]`, $response)
            const errors = $(SELECTORS.address.errors, $response_container).html();
            const address_display = $(SELECTORS.address.display, $response_container).html();
            const primary = !!$response_container.data('primary');

            // Copy errors
            if (errors) {
              $errorContainer.html(errors);
            } else {
              $errorContainer.empty();
            }

            // Update the address
            if (address_display) {
              this.$addressContainer.html(address_display);
            }

            // Update the primary state if required
            if (!this._primary && primary) {
              theme.addressManager.updatePrimary(this);
            }
          });
      });

      $(SELECTORS.address.delete, $form).on('click', event => {
        event.preventDefault();

        theme.addressUtils.deleteAddress(this.id).done(response => {
          // Remove the DOM element
          $container.remove();

          // Remove this address from the manager
          theme.addressManager.removeAddress(this.id);
        });
      });

      // Show form when clicking edit button
      $(SELECTORS.address.edit, $container).on('click', event => {
        $formContainer.show();
      });

      // Hide form when clicking cancel button
      $(SELECTORS.address.cancel, $form).on('click', event => {
        $formContainer.hide();
      });
    }

    /**
     * Wether this address is the primary address
     *
     * @type {Boolean}
     */
    get primary() {
      return this._primary
    }

    /**
     * Make this address primary
     */
    makePrimary() {
      this._primary = true;
      this.$primaryAddressInput.prop('checked', true);
    }

    /**
     * Make this address not primary
     */
    removePrimary() {
      this._primary = false;
      this.$primaryAddressInput.prop('checked', false);
      $(SELECTORS.address.primaryIndicator, this.$addressContainer).remove();
    }
  }

  $(() => {
    let $addressContainer = $(SELECTORS.managerContainer);
    if ($addressContainer.length > 0) {
      theme.addressUtils = new AddressUtils();
      theme.addressManager = new AddressManager($addressContainer.eq(0));
    }
  });

})(window.theme = window.theme || {}, jQuery);
