import { load } from '../utilities/vue';
import ContactPage from '../instances/ContactPage';

import '../../styles/templates/page.contact.scss';

load({
  contactPage: () => Promise.resolve(ContactPage),
});
