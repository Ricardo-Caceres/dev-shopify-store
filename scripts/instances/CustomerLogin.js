import { load } from '../utilities/vue';

import '../../styles/templates/customers/login.scss';

/** @constant {string} recoverHash - Password recovery form hash */
const recoverHash = '#recover';
const registerTemplate = 'register';

const { template: { name: templateName } } = window.theme;

/**
 * Customer Login instance options
 */
const instance = {
  name: 'CustomerLogin',
  data: {
    /**
     * Customer marketing preference
     *
     * @type {boolean}
     */
    acceptsMarketing: true,
    /**
     * Customer would like to add
     * subscription after registering
     *
     * @type {boolean}
     */
    addSubscription: false,
    /**
     * Show recovery form
     *
     * @type {boolean}
     */
    showRecoveryForm: window.location.hash === recoverHash,
    /**
     * Show register form
     *
     * @type {boolean}
     */
    showRegisterForm: templateName === registerTemplate,
  },
  mounted() {
    this.$nextTick(() => this.$refs.login.focus());

    this.hideDuplicateError();

    if (this.$refs.loginForm && this.$refs.recoverForm) {
      const successMessage = this.$refs.recoverForm.querySelector('.form__status--success');
      if (successMessage) {
        this.$refs.loginForm.insertBefore(successMessage, this.$refs.loginForm.firstChild);
      }
      this.$refs.loginForm.addEventListener('submit', () => {
        const secureSessionId = document.cookie.split(';').find((item) => item.includes('_uetsid'));
        const sessionId = window.sessionStorage.getItem('tt_sessionId');
        if (!sessionId && !secureSessionId) {
          window.location.reload();
        }

        window.localStorage.setItem('lastLoginFormSubmit', 'login');
      });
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
          window.localStorage.setItem('lastLoginFormSubmit', 'register');
        });
      }
    }
  },
  methods: {
    resetField(element) {
      element.setCustomValidity('');
      element.classList.remove('input-error');
    },
    hideDuplicateError() {
      const lastSubmitted = window.localStorage.getItem('lastLoginFormSubmit');
      if (lastSubmitted === 'register') {
        const registerError = this.$refs.registerForm.querySelector('.form__status--error');
        if (registerError) {
          registerError.classList.remove('form__status--hidden');
        }
      } else {
        const loginError = this.$refs.loginForm.querySelector('.form__status--error');
        if (loginError) {
          loginError.classList.remove('form__status--hidden');
        }
      }
    },
  },
};

load({
  login: () => Promise.resolve(instance),
});
