import axios from 'axios';

import '../../styles/components/_checkout-customer.scss';

/**
 * CheckoutCustomer component definition
 * This component renders the checkout customer forms
 *
 * @type {object}
 */
export default {
  template: '#checkout-customer-template',
  props: {
    customer: Object,
    nextStep: Object,
  },
  data() {
    return {
      acceptsMarketing: true,
      currentTab: 'login',
      message: '',
      recoverPassword: false,
      addSubscription: false,
    };
  },
  watch: {
    currentTab(tab) {
      try {
        window.sessionStorage.setItem('checkout_customer_tab', tab);
      } catch (error) {
        window.console.warn(error);
      }
      this.$nextTick(function bindSubmit() {
        this.$el.querySelectorAll('form').forEach(this.bindSubmit.bind(this));
      });
    },
  },
  mounted() {
    this.$el.querySelectorAll('form').forEach(this.bindSubmit.bind(this));
    if (window.sessionStorage.getItem('checkout_customer_tab')) {
      this.currentTab = window.sessionStorage.getItem('checkout_customer_tab');
    }
    if (window.sessionStorage.getItem('checkout_message')) {
      this.message = window.sessionStorage.getItem('checkout_message');
      try {
        window.sessionStorage.removeItem('checkout_message');
      } catch (error) {
        window.console.warn(error);
      }
    }
    if (this.$refs.registerForm) {
      const [password, confirm] = this.$refs.registerForm.querySelectorAll('[type="password"]');
      if (password && confirm) {
        password.addEventListener('change', () => this.resetField(password));
        confirm.addEventListener('change', () => this.resetField(confirm));
        this.$refs.registerForm.addEventListener('submit', (event) => {
          if (password.value !== confirm.value) {
            confirm.setCustomValidity(this.$t('customer.register.password_mismatch'));
            confirm.reportValidity();
            confirm.classList.add('input-error');
            event.preventDefault();
          }
        });
      }
    }
  },
  methods: {
    selectTab(tab) {
      this.currentTab = tab;
    },
    toggleRecoverPassword() {
      this.recoverPassword = !this.recoverPassword;
    },
    onCustomerLogout() {
      axios.get('/account/logout').then(() => {
        window.location.reload();
      });
    },
    resetField(element) {
      element.setCustomValidity('');
      element.classList.remove('input-error');
    },
    bindSubmit(form) {
      form.addEventListener('submit', () => {
        try {
          window.sessionStorage.setItem('checkout_redirect', '/pages/checkout');
        } catch (error) {
          window.console.warn(error);
        }
      });
    },
  },
};
