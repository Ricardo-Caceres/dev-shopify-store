import { load } from '../utilities/vue';
import '../utilities/vue/checkout';
import Checkout from '../instances/Checkout';
import Subscription from '../instances/Subscription';
import '../partials/checkout';

import '../../styles/layout/checkout.scss';

load({
  checkout: () => Promise.resolve(Checkout),
  subscription: () => Promise.resolve(Subscription),
});
