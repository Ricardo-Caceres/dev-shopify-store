import { load } from '../utilities/vue';
import CollectionPage from '../instances/CustomerCollectionPage';

import '../../styles/templates/critical.collection.scss';
import '../../styles/templates/collection.scss';

load({
  collection: () => Promise.resolve(CollectionPage),
});
