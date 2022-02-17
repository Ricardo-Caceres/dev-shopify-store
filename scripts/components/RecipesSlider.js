import TinySlider from 'vue-tiny-slider';
import { blogArticlesFactory as blogFactory } from '../objects/Blog/Factory';
import Recipe from './Recipe';

import '../../styles/components/_recipes-slider.scss';

export default {
  components: {
    TinySlider,
    Recipe,
  },
  props: {
    blogHandle: {
      type: String,
      required: true,
    },
    productHandle: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      blog: blogFactory.create({ handle: this.blogHandle }),
    };
  },
  created() {
    this.search();
  },
  methods: {
    search() {
      blogFactory
        .load(this.blog, {
          handle: this.blogHandle,
          query: this.productHandle,
        })
        .then(({ articles }) => {
          this.blog.articles = articles;
        });
    },
  },
};
