import { load } from '../utilities/vue';
import CustomerRepository from '../objects/Customer/Repository';
import ProductPage from '../instances/ProductPage';
import onFirstEvent from '../utilities/onFirstEvent';

import '../../styles/templates/critical.product.scss';
import '../../styles/templates/product.scss';

const customer = CustomerRepository.getCustomer();
const onFirstInteraction = customer.location ? Promise.resolve() : Promise.any([
  onFirstEvent(window, 'scroll'),
  onFirstEvent(window, 'touchstart'),
  onFirstEvent(window, 'mousemove'),
  new Promise((resolve) => window.addEventListener('load', () => {
    setTimeout(resolve, 3000);
  })),
]);

load({
  pdp_membership: () => onFirstInteraction.then(() => ProductPage),
});
