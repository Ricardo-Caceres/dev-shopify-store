import { load } from '../utilities/vue';
import DeveloperPage from '../instances/DeveloperPage';

import '../../styles/templates/page.dev.scss';

load({
  developerPage: () => Promise.resolve(DeveloperPage),
});
