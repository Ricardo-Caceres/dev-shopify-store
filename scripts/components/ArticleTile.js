import truncate from 'lodash/truncate';
import ResponsiveImage from './ResponsiveImage';

import '../../styles/components/_article-tile.scss';

export default {
  components: {
    ResponsiveImage,
  },
  props: {
    /**
     * Article data
     */
    article: {
      type: Object,
      required: true,
    },
    excerptLength: {
      type: Number,
      default: 75,
    },
  },
  computed: {
    /**
     * Article URL
     *
     * @returns {number} total raw value
     */
    excerpt() {
      return truncate(this.article.content, {
        length: this.excerptLength,
        separator: ' ',
      });
    },
  },
  template: '#article-tile',
};
