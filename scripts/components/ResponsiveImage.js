import imageFactory from '../objects/Image/Factory';

/** @constant {object} settings - Theme settings */
const { settings } = window.theme;

/**
 * Responsive image component
 * This component renders a lazy-loaded, responsive image
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * JSON image object
     */
    imageData: {
      type: Object,
      required: true,
    },
    /**
     * Additional HTML attributes for the img
     */
    imageAttributes: Array,
    /**
     * Additional class names for the img
     */
    imageClass: String,
    /**
     * Array of responsive sizes
     */
    sizes: {
      type: Array,
      default: () => settings.responsive_sizes,
      validator: (value) => value.length,
    },
    /**
     * Maximum image dimensions in {width}x{height} format
     */
    maxSize: {
      type: String,
      default: '',
    },
    /**
     * Crop mode, used if both max width and max height are specified
     */
    crop: {
      type: String,
      validator: (value) => ['top', 'bottom', 'center', 'left', 'right'].indexOf(value) > -1,
    },
    /**
     * Image alt text
     */
    altText: String,
    /**
     * Image alt text
     */
    ariaLabelText: String,
    /**
     * Additional HTML attributes for the wrapper
     */
    wrapperAttributes: Array,
    /**
     * Additional class names for the wrapper
     */
    wrapperClass: String,
  },
  computed: {
    /**
     * Image aspect ratio
     *
     * @returns {number} Width to height ratio
     */
    aspectRatio() {
      if (!this.image.aspect_ratio || (this.crop && this.maxHeight && this.maxWidth)) {
        return this.maxWidth / this.maxHeight;
      }
      return this.image.aspect_ratio;
    },
    /**
     * Factory generated image object
     *
     * @returns {object} Image object instnace
     */
    image() {
      return imageFactory.create(this.imageData);
    },
    /**
     * Image alt text
     *
     * @returns {string} Alt text
     */
    imgAlt() {
      return this.altText || this.image.alt;
    },
    /**
     * Responsive image widths
     *
     * @returns {string} Widths for srcset
     */
    imgWidths() {
      const widths = this.sizes.filter((size) => size < this.maxWidth);
      return `[${widths.concat(this.maxWidth).join(',')}]`;
    },
    /**
     * Image URL
     *
     * @returns {string} Dynamic img src value
     */
    imgUrl() {
      let size = '';
      if (this.maxWidth && this.maxHeight) {
        size = '{width}x{height}';
      } else if (this.maxWidth) {
        size = '{width}x';
      } else if (this.maxHeight) {
        size = 'x{height}';
      }
      if (this.crop) {
        size += `_crop_${this.crop}`;
      }
      return this.$options.filters.img_url(this.image.src, size);
    },
    /**
     * Maximum image height
     *
     * @returns {number} Image height
     */
    maxHeight() {
      return this.maxSizes[1] || this.image.height;
    },
    /**
     * Maximum image size
     *
     * @returns {Array.<number, number>} Image max width and height
     */
    maxSizes() {
      const [width, height] = this.maxSize.split('x');
      return [width, height].map((value) => Number(value) || NaN);
    },
    /**
     * Maximum image width
     *
     * @returns {number} Image width
     */
    maxWidth() {
      return this.maxSizes[0] || this.image.width;
    },
    /**
     * Image object fit
     *
     * @returns {string} Cover or contain
     */
    objectFit() {
      return this.crop && this.maxHeight && this.maxWidth ? 'cover' : 'contain';
    },
    /**
     * Image object position
     *
     * @returns {string} Object alignment
     */
    objectPosition() {
      return this.crop || 'left';
    },
    /**
     * Wrapper CSS vars
     *
     * @returns {string} Inline style declaration
     */
    wrapperStyle() {
      const vars = {
        'aspect-ratio': `${100 / this.aspectRatio}%`,
        'max-height': `${this.maxHeight}px`,
        'max-width': `${this.maxWidth}px`,
        'object-fit': this.objectFit,
        'object-position': this.objectPosition,
      };
      return Object.keys(vars).map((key) => `--${key}:${vars[key]};`).join('');
    },
  },
  template: `
    <div
      class="responsive-image"
      :class="wrapperClass"
      :style="wrapperStyle"
      v-bind="wrapperAttributes"
    >
      <img
        class="responsive-image__image lazyload"
        tabindex="-1"
        :class="imageClass"
        :data-src="imgUrl"
        :data-widths="imgWidths"
        :data-aspectratio="aspectRatio"
        :data-sizes="'auto'"
        :alt="imgAlt"
        :aria-label="ariaLabelText"
        v-bind="imageAttributes"
        @lazyloaded="$emit('lazyloaded', $event)"
      >
    </div>
  `,
};
