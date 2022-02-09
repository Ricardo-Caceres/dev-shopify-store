import CollectionAttributes from '../objects/Collection/Attributes/Default';
import NostoProvider from '../objects/Collection/Providers/Nosto';
import Factory from '../objects/Factory';

/** @constant {Factory} factory - Collection factory */
const collectionFactory = new Factory(CollectionAttributes, [NostoProvider]);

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
    };
  },
  created() {
    this.search();
  },
  updated() {
    // Update the lazy load instance to
    // lazy load the product tile images
    this.$nextTick(function () {
      theme.lazy_load_instance.update();
    });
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
          this.products = products;
          this.title = title;
          if (products.length) {
            this.$nextTick(() => {
              this.initSlider();
              this.$emit('slider-loaded', this.placementId);
            })
          }
        });
    },
    initSlider() {
      const $slider = $(this.$refs.jsNostoCollection);
      const $prevArrow = $(this.$refs.jsNostoCollectionPrev);
      const $nextArrow = $(this.$refs.jsNostoCollectionNext);

      $slider.slick({
        infinite: false,
        centerMode: false,
        mobileFirst: true,
        adaptiveHeight: false,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: true,
        prevArrow: $prevArrow,
        nextArrow: $nextArrow,
        responsive: [
          {
            breakpoint: 640,
            settings: {
              slidesToShow: 2.5,
            }
          },
          {
            breakpoint: 960,
            settings: {
              slidesToShow: 4,
            }
          },
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: 6,
            }
          }
        ]
      });
    },
  },
};
