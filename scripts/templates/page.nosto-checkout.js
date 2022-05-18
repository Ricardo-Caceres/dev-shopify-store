import { load } from '../utilities/vue';
import NostoCheckout from '../instances/NostoCheckout';

import '../../styles/templates/page.nosto-checkout.scss';

load({
  nostoCheckout: () => Promise.resolve(NostoCheckout),
});
