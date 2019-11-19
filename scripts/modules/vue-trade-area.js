((theme, Vue, $) => {

  function init() {
    new Vue({
      el: '.js-trade-area-modal',
      data: {
        customer: theme.customer,
        inputted_zip: theme.customer.zip,
        state: 'welcome',
        klaviyo_form_shown: false,
        klaviyo_state: 'input'
      },
      methods: {
        updateZip() {
          this.customer.updateZip(this.inputted_zip, true)
            .done(() => this.state = 'inside')
            .fail(() => this.state = 'outside');
        },
        changeZip() {
          this.state = 'welcome';
        },
        toggleKlaviyoForm() {
          this.klaviyo_form_shown = !this.klaviyo_form_shown;
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
