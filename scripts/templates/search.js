import { load } from '../utilities/vue';
import SearchPage from '../instances/SearchPage';

import '../../styles/templates/search.scss';

load({
  searchPage: () => Promise.resolve(SearchPage),
});
