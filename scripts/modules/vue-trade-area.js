((theme, Vue, $) => {

  /**
   * A Vue instance for the trade area
   */
  function init() {
    theme.trade_area_modal = new Vue({
      el: '.vue-trade-area-modal',
      data: {
        customer: theme.customer,
        inputted_zip: theme.customer.zip,
        state: 'welcome',
        klaviyo_form_shown: false,
        klaviyo_state: 'input',
        modal_open: false
      },
      methods: {
        updateZip() {
          if (!this.inputted_zip) {
            return;
          }

          this.customer.setZip(this.inputted_zip)
            .done((store) => {
              const { store: { shipping_types } } = store;
              const hasPickup = shipping_types.includes('in_store_pickup');
              const hasDelivery = shipping_types.includes('local');

              if (hasPickup && hasDelivery) {
                this.state = 'delivery_and_pickup'
              } else if (hasPickup && !hasDelivery) {
                this.state = 'pickup_only'
              } else {
                this.state = 'delivery_only'
              }

              theme.product_inventory.getInventory(this.customer.store_id);

            })
            .fail(() => this.state = 'outside');
        },
        changeZip() {
          this.state = 'welcome';
        },
        toggleKlaviyoForm() {
          this.klaviyo_form_shown = !this.klaviyo_form_shown;
        },
        openModal() {
          this.state = 'welcome';
          this.modal_open = true;
        },
        closeModal() {
          this.modal_open = false;
        },
        submit_klaviyo(event) {
          let settings = {
            'async': true,
            'crossDomain': true,
            'url': '//manage.kmail-lists.com/ajax/subscriptions/subscribe',
            'method': 'POST',
            'headers': {
              'content-type': 'application/x-www-form-urlencoded',
              'cache-control': 'no-cache'
            },
            'data': $(event.target).serialize()
          };

          $.ajax(settings).done((resp) => {
            if (resp.success) { // 200 OK success = true
              this.klaviyo_state = 'success';
            } else { // 200 OK success = false
              this.klaviyo_state = 'error';
          }
          }).fail((resp) => { // Not 200 OK
            this.klaviyo_state = 'error';
          });
        }
      },
      computed: {
        zip_not_set() {
          return this.state === 'welcome';
        },
        zip_served() {
          return this.state !== 'welcome' && this.state !== 'outside';
        },
        zip_not_served() {
          return this.state === 'outside'
        },
      },
      mounted() {
        this.modal_open = !theme.customer.zip;
      }
    });

    new Vue({
      el: '.vue-trade-area-header',
      data: {
        customer: theme.customer,
        popup_shown: false
      },
      computed: {
        trade_state() {
          if (!this.customer.zip && !this.customer.store) return 'welcome'; // zip code not set

          if (this.customer.zip && this.customer.store) { // zip code served
            const hasPickup = this.customer.store.shipping_types.includes('in_store_pickup');
            const hasDelivery = this.customer.store.shipping_types.includes('local');

            if (hasPickup && hasDelivery) return 'delivery_and_pickup';
            if (hasPickup && !hasDelivery) return 'pickup_only';

            return 'delivery_only';
          }

          return 'outside'; // zip code not served
        }
      },
      methods: {
        openTradeModal() {
          theme.trade_area_modal.openModal();
          this.popup_shown = false;
        },
        closeTradeModal() {
          theme.trade_area_modal.closeModal();
          this.popup_shown = false;
        },
        togglePopup() {
          this.popup_shown = !this.popup_shown;
        },
        closePopup() {
          this.popup_shown = false;
        }
      },
      created() {
        document.addEventListener('close-trade-popup', this.closePopup);
      },
      destroyed() {
        document.removeEventListener('close-trade-popup', this.closePopup);
      },
    })
  }

  $(init);
})(window.theme = window.theme || {}, window.Vue, jQuery);
