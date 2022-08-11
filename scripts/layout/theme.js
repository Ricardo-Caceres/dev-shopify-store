import '../utilities/webpack-path';
import debounce from 'lodash/debounce';
import onFirstEvent from '../utilities/onFirstEvent';
import { load } from '../utilities/vue';
import Footer from '../instances/Footer';
import Header from '../instances/Header';
import Subscription from '../instances/Subscription';
import TradeArea from '../instances/TradeArea';
import customTriggers from '../partials/customTriggers';
import inputs from '../partials/inputs';
import CustomerRepository from '../objects/Customer/Repository';
import '../partials/applabb';

import '../../styles/layout/critical.theme.scss';
import '../../styles/layout/theme.scss';
import '../../styles/layout/vendors.scss';

const { settings: { klaviyoId } } = window.theme;
/**
 * Capture root element to initialize js-dependent css variables below
 */
const rootEl = document.querySelector(':root');

// Inner height css variable
rootEl.style.setProperty('--window-inner-height', `${window.innerHeight}px`);
window.addEventListener('resize', debounce(() => { // adjust value on resize
  rootEl.style.setProperty('--window-inner-height', `${window.innerHeight}px`);
}, 500));

const customer = CustomerRepository.getCustomer();
const onFirstInteraction = customer.location ? Promise.resolve() : Promise.any([
  onFirstEvent(window, 'scroll'),
  onFirstEvent(window, 'touchstart'),
  onFirstEvent(window, 'mousemove'),
  new Promise((resolve) => window.addEventListener('load', () => {
    setTimeout(resolve, 3000);
  })),
]);

onFirstInteraction.then(() => {
  inputs(document.body);
  customTriggers(document.body);
  // import(/* webpackChunkName: "fresh-chat" */ '../partials/freshChat');
  // Identify the user for Klaviyo analytics
  if (customer.email) {
    import(/* webpackChunkName: "klaviyo" */ '../utilities/klaviyo').then(({ default: Klaviyo }) => {
      Klaviyo(klaviyoId).then(({ identify }) => {
        identify();
      });
    });
  }
});

load({
  header: () => onFirstInteraction.then(() => Header),
  footer: () => onFirstInteraction.then(() => Footer),
  subscription: () => onFirstInteraction.then(() => Subscription),
  tradearea: () => onFirstInteraction.then(() => TradeArea),
});
