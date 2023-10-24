import Vue from 'vue';
import VueI18n from 'vue-i18n';
// import Bugsnag from '@bugsnag/js';
// import BugsnagPluginVue from '@bugsnag/plugin-vue';
import MQ from 'vue-match-media/src';
import { formatMoney } from '@shopify/theme-currency';
import { bindTrigger } from '../partials/customTriggers';
import { bindInput, toggleClass } from '../partials/inputs';
import formatAmPm from './formatAmPm';
import handleize from './handleize';
import imgUrl from './imgUrl';
import ResponsiveImage from '../components/ResponsiveImage';

/** @constant {object?} customer - Customer data */
// eslint-disable-next-line no-unused-vars
const { customer } = window.theme;

// Bugsnag.start({
//   apiKey: '6005c33459475f7e81c4157c78874137',
//   appType: window.localStorage.getItem('custom_view') === 'applabb' ? 'mobile' : 'theme',
//   plugins: [new BugsnagPluginVue()],
//   releaseStage: process.env.NODE_ENV,
// });

// if (customer) {
//   Bugsnag.setUser(customer.id, customer.email, `${customer.first_name} ${customer.last_name}`);
// }

// Bugsnag.getPlugin('vue').installVueErrorHandler(Vue);

/**
 * @constant {string} messages - Locale strings
 * @constant {string} locale - Shop locale
 * @constant {string} moneyFormat - Shop money format
 * @constant {string} moneyWithCurrencyFormat - Shop money format with currency
 */
const {
  locales: messages,
  shop: {
    locale,
    moneyFormat,
    moneyWithCurrencyFormat,
  },
} = window.theme;

// Ignore 3d models
Vue.config.ignoredElements = ['model-viewer'];

// Register global filters
Vue.filter('handle', (string) => handleize(string));
Vue.filter('handleize', (string) => handleize(string));
Vue.filter('img_url', (src, size) => imgUrl(src, size));
Vue.filter('money', (amount, format = moneyFormat) => formatMoney(amount, format));
Vue.filter('money_with_currency', (amount, format = moneyWithCurrencyFormat) => formatMoney(amount, format));
Vue.filter('processAMPM', (string) => formatAmPm(string));
Vue.filter('toFormattedDate', (number) => new Date(number).toDateString());

// Register global components
Vue.component('ResponsiveImage', ResponsiveImage);

// Register global directives
Vue.directive('floating-label', {
  inserted: bindInput,
  update: toggleClass,
});
Vue.directive('custom-trigger', {
  inserted(element, binding) {
    bindTrigger(element, binding.value);
  },
});

// Use internationalization plugin
Vue.use(VueI18n);

/** @constant {VueI18n} i18n - Internationalization configuration */
const i18n = new VueI18n({ locale, messages });

// Use match media plugin
Vue.use(MQ);

/** @constant {object} mq - Media queries */
const mq = {
  phone: '(max-width: 44.99rem)',
  tablet: '(max-width: 59.99rem)',
  tablet_w: '(max-width: 74.99rem)',
  desktop: '(min-width: 75rem)',
};

/**
 * Initialize Vue instance
 *
 * @param {Element} el - Root element
 * @param {object} options - Instance options
 * @returns {Vue} Vue instance
 */
const init = (el, options = {}) => {
  const defaults = {
    el,
    i18n,
    mq,
  };
  return new Vue({ ...defaults, ...options });
};

/**
 * Load Vue instance configuration
 *
 * @param {object} registry - Vue instance registry
 */
const load = (registry) => {
  document.querySelectorAll('[data-vue]').forEach((element) => {
    const alias = element.dataset.vue;
    if (alias && !(alias in registry)) {
      return;
    }
    if (!alias) {
      init(element);
    } else if (alias in registry) {
      registry[alias](element)
        .then((config) => init(element, config))
        .catch((error) => {
          window.console.warn(error);
        });
    }
    element.removeAttribute('data-vue');
  });
};

/**
 * Vue initialization methods
 *
 * @type {object} Vue initialization API
 */
export { init, load };
