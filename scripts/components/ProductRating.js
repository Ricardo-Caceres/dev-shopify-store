import '../../styles/components/_product-rating.scss';

/**
 * Product rating component definition
 */
export default {
  props: {
    product: {
      type: Object,
      required: true,
    },
    maxStars: {
      type: Number,
      default: 5,
    },
  },
  computed: {
    starRatingPercent() {
      return Math.round((this.product.reviews_average / this.maxStars) * 100);
    },
  },
  template: `
    <div class="product-rating">
      <a
        class="product-rating__link"
        :href="product.url + '#reviews'"
        v-bind:aria-label="product.title + ' Product Rating'"
        @click.prevent="$emit('show-reviews')"
      >
        <span class="product-rating__stars"
          :style="{ '--width': starRatingPercent + '%' }"
        ></span>
        <span class="product-rating__average"
          v-text="product.reviews_average + ' star rating'"
        ></span>
        <span class="product-rating__count"
          :title="product.reviews_count + ' Reviews'"
          v-text="product.reviews_count"
        ></span>
      </a>
    </div>
  `,
};
