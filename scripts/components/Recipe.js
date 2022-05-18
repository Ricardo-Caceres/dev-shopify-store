import ResponsiveImage from './ResponsiveImage';

import '../../styles/components/_recipe.scss';
import '../../styles/components/_recipekit.scss';

export default {
  components: {
    ResponsiveImage,
  },
  props: {
    recipe: Object,
  },
  template: '#recipe-tile',
};
