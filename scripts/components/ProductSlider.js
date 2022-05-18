import TinySlider from 'vue-tiny-slider';
import { collectionProductsFactory as collectionFactory } from '../objects/Collection/Factory';
import ProductTile from './ProductTile';

import '../../styles/components/_slider.scss';

export default {
  components: {
    ProductTile,
    TinySlider,
    modal: () => import(/* webpackChunkName: "modal" */ '../components/Modal'),
    'product-reviews': () => import(/* webpackChunkName: "product-reviews" */ '../components/ProductReviews'),
  },
  props: {
    handle: {
      type: String,
      required: true,
    },
    limit: {
      type: Number,
      default: 10,
      required: false,
    },
  },
  data() {
    return {
      collection: collectionFactory.create({ handle: this.handle }),
      isReviewsShown: false,
      reviewProduct: null,
      isDragging: false,
    };
  },
  computed: {
    products() {
      return this.collection.products;
    },
  },
  created() {
    this.search();
  },
  methods: {
    search() {
      collectionFactory.load(
        this.collection, { handle: this.collection.handle, limit: this.limit },
      )
        .then((result) => {
          Object.assign(this.collection, result);

          this.$nextTick(() => {
            this.trackSliderDrag();
          });
        });
    },
    trackSliderDrag() {
      const { slider } = this.$refs.tinySlider;

      slider.events.on('dragMove', () => {
        this.isDragging = true;
      });
      slider.events.on('dragEnd', () => {
        this.isDragging = false;
      });
    },
    showReviews(product) {
      this.reviewProduct = product;
      this.isReviewsShown = true;
    },
  },
};
