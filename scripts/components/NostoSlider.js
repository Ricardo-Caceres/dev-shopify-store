import TinySlider from 'vue-tiny-slider';
import { recommendedCollectionFactory as collectionFactory } from '../objects/Collection/Factory';
import ProductTile from './ProductTile';

import '../../styles/components/_slider.scss';

/**
 * @constant {object} collectionContext - Current collection data
 * @constant {object} productContext - Current product data
 * @constant {object} searchContext - Current search data
 */
const {
  collection: collectionContext,
  product: productContext,
  search: searchContext,
} = window.theme;

export default {
  components: {
    ProductTile,
    TinySlider,
  },
  props: {
    placementId: {
      type: String,
      required: true,
    },
    pageType: {
      type: String,
      required: false,
      default: 'index',
    },
    context: {
      type: Object,
      required: false,
      default: () => ({
        handle: collectionContext ? collectionContext.handle : undefined,
        id: productContext ? productContext.id : undefined,
        terms: searchContext ? searchContext.terms : undefined,
      }),
    },
    limit: {
      type: Number,
      default: 25,
    },
  },
  data() {
    return {
      products: [],
      title: '',
      isDragging: false,
    };
  },
  created() {
    this.search();
  },
  methods: {
    search() {
      collectionFactory
        .load({}, {
          placementId: this.placementId,
          page: this.pageType,
          context: this.context,
          limit: this.limit,
        })
        .then(({ products, title }) => {
          if (!products.length) {
            document.dispatchEvent(new CustomEvent('noSuggestionsFound'));
            return;
          }

          this.products = products;
          this.title = title;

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
  },
};
