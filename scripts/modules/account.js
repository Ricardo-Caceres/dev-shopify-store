/**
 * ACCOUNT LIBRARY
 *
 * @description Handles account login and registration, as well as display / template logic for these pages.
 * AJAX login & validation logic could be written here if required.
 * @namespace theme.account
 */

((theme, $) => {

  const ELEMENTS = {
    addresses: $('.customer-addresses'),
    login: $('.customer-login'),
    loginForm: $('.form--customer-login'),
    recoverSuccess: $('.form--recover-customer-password .form__status--success')
  }

  const CLASSES = {
    loginRecover: 'customer-login--recover'
  }

  class Account {

    /**
     * Creates an instance of Account.
     *
     * @constructs Account
     */
    constructor() {
      this.toggleRecover(ELEMENTS.login);
      if (ELEMENTS.recoverSuccess.length) {
        ELEMENTS.loginForm.prepend(ELEMENTS.recoverSuccess);
      }
      if (ELEMENTS.addresses.length) {
        this.initAddressForm();
      }
    }
    
    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Toggles between display of reset password and login screens.
     */
    toggleRecover($container) {
      if (!$container.length) {
        return;
      }
      $(window).on('hashchange.login-recover', () => {
        $container.toggleClass(CLASSES.loginRecover, window.location.hash === '#recover');
      }).triggerHandler('hashchange.login-recover');
    }

    /**
     * Address form functionality
     */
    initAddressForm() {
      $('.address-country-option').each(function() {
        new Shopify.CountryProvinceSelector(
          this.dataset.formId + '-AddressCountry',
          this.dataset.formId + '-AddressProvince',
          { hideElement: this.dataset.formId + '-AddressProvinceContainer' }
        );
      });

      $('.customer-address__action--delete').on('click', function(event) {
        event.preventDefault();
        if (confirm(this.dataset.confirmMessage || 'Are you sure you wish to delete this address?')) {
          Shopify.postLink(this.href, {
            parameters: { _method: 'delete' }
          });
        }
      });
    }
  }

  // Global export
  theme.account = new Account();

})(window.theme = window.theme || {}, jQuery);
