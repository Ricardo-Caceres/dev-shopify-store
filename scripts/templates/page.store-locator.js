import { load } from '../utilities/vue';
import StoreLocator from '../instances/StoreLocator';

import '../../styles/templates/page.scss';

load({
  storeLocator: () => Promise.resolve(StoreLocator),
});
