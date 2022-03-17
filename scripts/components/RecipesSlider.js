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
      recipeHandles: [],
    };
  },
  created() {
    this.getMetaRecipes();
    this.search();
  },
  methods: {
    getMetaRecipes() {
      const recipes = document.querySelector('[data-meta-recipes]');
      this.recipeHandles = recipes.getAttribute('data-meta-recipes').split(',');
    },
    search() {
      blogFactory
        .load(this.blog, {
          handle: this.blogHandle,
          query: this.recipeHandles[0] ? this.recipeHandles : this.productHandle,
        })
        .then(({ articles }) => {
          this.blog.articles = articles;
        });
    },
  },
};
