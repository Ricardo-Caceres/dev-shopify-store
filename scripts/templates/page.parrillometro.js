import '../../styles/templates/page.parrillometro.scss';
import { load } from '../utilities/vue';
import featuredCollection from '../instances/FeaturedCollectionSection';

load({
  featuredCollection: () => Promise.resolve(featuredCollection),
});
