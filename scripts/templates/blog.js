import { load } from '../utilities/vue';
import BlogPage from '../instances/BlogPage';

import '../../styles/templates/blog.scss';

load({
  blog: () => Promise.resolve(BlogPage),
});
