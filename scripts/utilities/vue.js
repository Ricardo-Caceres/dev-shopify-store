// import Vue from 'vue';
import VueI18n from 'vue-i18n';
// import Bugsnag from '@bugsnag/js';
// import BugsnagPluginVue from '@bugsnag/plugin-vue';
import MQ from 'vue-match-media/src';
import { formatMoney } from '@shopify/theme-currency';
// import { bindTrigger } from '../partials/customTriggers';
// import { bindInput, toggleClass } from '../partials/inputs';
import handleize from './handleize';
import imgUrl from './imgUrl';
// import ResponsiveImage from '../components/ResponsiveImage';

const { Vue } = window;

const { customer } = window.theme;

// Bugsnag.start({
//   apiKey: 'a135a9e0a82f0a0789fcd91a443d9d16',
//   appType: window.localStorage.getItem('custom_view') === 'applabb' ? 'mobile' : 'theme',
//   plugins: [new BugsnagPluginVue()],
//   releaseStage: process.env.NODE_ENV,
// });

// if (customer) {
//   Bugsnag.setUser(customer.id, customer.email, `${customer.first_name} ${customer.last_name}`);
// }

// Bugsnag.getPlugin('vue').installVueErrorHandler(Vue);

Vue.config.ignoredElements = ['model-viewer'];
Vue.config.devtools = true;
Vue.use(VueI18n);
const i18n = new VueI18n({
  locale: window.theme.shop.locale,
  messages: window.theme.locales,
});

Vue.use(MQ);
const mq = {
  phone: '(max-width: 44.99rem)',
  tablet: '(max-width: 59.99rem)',
  tablet_w: '(max-width: 74.99rem)',
  desktop: '(min-width: 75rem)',
};

Vue.filter('handle', (string) => handleize(string));
Vue.filter('handleize', (string) => handleize(string));
Vue.filter('img_url', (src, size) => imgUrl(src, size));
Vue.filter('money', (amount) => formatMoney(amount, window.theme.shop.moneyFormat));
Vue.filter('money_with_currency', (amount) => formatMoney(amount, window.theme.shop.moneyFormatWithCurrency));
Vue.filter('processAMPM', (string) => {
  const times = string.split(':');
  const hour = parseInt(times[0], 10);
  const ampmOutput = [];

  ampmOutput.push(hour % 12 || 12);

  if (parseInt(times[1], 10) > 0) {
    ampmOutput.push(':', times[1]);
  }

  ampmOutput.push(hour < 12 || hour === 24 ? 'AM' : 'PM');

  return ampmOutput.join('');
});

// Vue.component('ResponsiveImage', ResponsiveImage);

// Vue.directive('floating-label', {
//   inserted: bindInput,
//   update: toggleClass,
// });

// Vue.directive('custom-trigger', {
//   inserted(element, binding) {
//     bindTrigger(element, binding.value);
//   },
// });

const init = (el, options = {}) => {
  const defaults = {
    el,
    i18n,
    mq,
  };
  return new Vue({ ...defaults, ...options });
};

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

export { init, load };
