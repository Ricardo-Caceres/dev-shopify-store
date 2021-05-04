(function() {

  const id = 'checkout-customer';

  const template = '#checkout-customer-template';

  const { cart, util } = theme;

  const props = {
    customer: Object,
    nextStep: Object,
  }

  const data = function() {
    return {
      currentTab: 'login',
      message: '',
      recoverPassword: false,
    }
  };

  const watch = {
    currentTab(tab) {
      try {
        window.sessionStorage.setItem('checkout_customer_tab', tab);
      } catch (e) {
      }
      this.$nextTick(function() {
        this.$el.querySelectorAll('form').forEach(this.bindSubmit.bind(this));
      });
    },
  }

  const mounted = function() {
    this.$el.querySelectorAll('form').forEach(this.bindSubmit.bind(this));
    if (window.sessionStorage.getItem('checkout_customer_tab')) {
      this.currentTab = window.sessionStorage.getItem('checkout_customer_tab');
    }
    if (window.sessionStorage.getItem('checkout_message')) {
      this.message = window.sessionStorage.getItem('checkout_message');
      this.messageOrigin = window.sessionStorage.getItem('checkout_message_origin');
      this.messageSuccess = window.sessionStorage.getItem('checkout_message_success');
      try {
        window.sessionStorage.removeItem('checkout_message');
        window.sessionStorage.removeItem('checkout_message_origin');
        window.sessionStorage.removeItem('checkout_message_success');
      } catch (e) {
      }
    }
    if (this.$refs.subscribe) {
      const [password, confirm] = this.$refs.subscribe.querySelectorAll('[type="password"]');
      if (password && confirm) {
        password.addEventListener('change', () => this.resetField(password));
        confirm.addEventListener('change', () => this.resetField(confirm));
        this.$refs.subscribe.addEventListener('submit', (event) => {
          if (password.value !== confirm.value) {
            confirm.setCustomValidity('Las contraseñas no coinciden.');
            confirm.reportValidity();
            confirm.classList.add('input-error');
            event.preventDefault();
          }
        });
      }
    }
  };

  const methods = {
    selectTab(tab) {
      this.currentTab = tab;
    },
    toggleRecoverPassword() {
      this.recoverPassword = !this.recoverPassword;
    },
    onCustomerLogout() {
      $.ajax('/account/logout').then(() => window.location.href = '/pages/checkout')
    },
    resetField(element) {
      element.setCustomValidity('');
      element.classList.remove('input-error');
    },
    bindSubmit(form) {
      form.addEventListener('submit', () => {
        try {
          window.sessionStorage.setItem('checkout_redirect', '/pages/checkout');

          if (form.id === 'create_customer' && (new FormData(form)).get('unlimited')) {
            window.sessionStorage.setItem('checkout_membership', 'add');
          } else {
            window.sessionStorage.removeItem('checkout_membership');
          }
        } catch (e) {
        }
      });
    },
  };


  Vue.component(id, { props, data, watch, mounted, methods, template });

})();
