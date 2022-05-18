import Vue from 'vue';
import TinySlider from 'vue-tiny-slider';
import Photoswipe from 'vue-pswipe';
import imgUrl from '../utilities/imgUrl';
import PreviouslyOrderedDates from '../mixins/PreviouslyOrderedDates';

Vue.use(Photoswipe);

/* The Product Gallery component used for the PDP.
  This feature uses two tiny-sliders, one thumbnail slider and one main (media) slider.
  Both tiny-sliders are in sync via refs and the index of selected media.
*/

export default {
  mixins: [PreviouslyOrderedDates],
  props: {
    product: Object,
    media: Array,
  },
  components: {
    TinySlider,
  },
  data() {
    return {
      options: {
        items: 1,
        loop: false,
        touch: false,
      },
      thumbnailIndex: 0,
      galleryIndex: 0,
      windowSize: window.innerWidth,
    };
  },
  computed: {
    imagesArray() {
      const imagesArr = this.media.filter((m) => m.media_type === 'image');
      return imagesArr;
    },
    inStock() {
      return this.product.selected_or_first_available_variant.inventory_quantity > 0;
    },
    /**
     * @returns {boolean} - New products badge to show for this tile
     */
    newProduct() {
      const publishedAtDate = new Date(this.product.published_at);
      const msElapsedSincePublish = Math.abs(new Date() - publishedAtDate);
      const daysElapsedSincePublish = Math.ceil(msElapsedSincePublish / (1000 * 60 * 60 * 24));
      return daysElapsedSincePublish <= 60;
    },
  },
  mounted() {
    if (this.$refs.gallerySlider) {
      this.$refs.gallerySlider.slider.events.on('indexChanged', (e) => {
        this.changeThumbnailSlide(e);
      });
    }
  },
  methods: {
    imgUrl,
    changeGallerySlide(index) {
      this.thumbnailIndex = index;
      this.galleryIndex = index;
      this.$refs.gallerySlider.slider.goTo(index);
    },
    buildZoomImageItems(images) {
      return images.map((image) => ({
        src: image.src,
        alt: image.alt,
      }));
    },
    onProductZoom() {
      const images = this.buildZoomImageItems(this.imagesArray);
      this.$Pswp.open({
        items: images,
        options: {
          index: this.galleryIndex,
        },
      });
      document.querySelector('.pswp__button--close').addEventListener('pswpTap', (e) => {
        e.preventDefault();
        e.stopPropagation();
      }, true);
    },
    changeThumbnailSlide() {
      const galleryGetInfo = this.$refs.gallerySlider.slider.getInfo();
      const galleryDisplayIndex = galleryGetInfo.displayIndex - 1;
      this.thumbnailIndex = galleryDisplayIndex;
      this.galleryIndex = galleryDisplayIndex;
      this.$refs.thumbnailSlider.slider.goTo(galleryDisplayIndex);
    },
    isThumbnailSelected(index) {
      return index === this.galleryIndex;
    },
  },

};
