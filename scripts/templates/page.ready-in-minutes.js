import { load } from '../utilities/vue';
import Video from '../instances/Video';

import '../../styles/templates/page.ready-in-minutes.scss';

load({
  video: () => Promise.resolve(Video),
});
