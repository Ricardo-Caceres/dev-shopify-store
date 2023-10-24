import TinySlider from 'vue-tiny-slider';

import '../../styles/components/_slidertext.scss';

/**
 * Slideshow section options
 */
const sliderSettings = {
  dates: {
    items: 2,
    loop: false,
    nav: false,
    controlsContainer: '#customize-controls',
    mouseDrag: true,
    preventScrollOnTouch: 'force',
    slideBy: 2,
    responsive: {
      1200: {
        items: 4,
      },
      960: {
        items: 3,
      },
      700: {
        items: 2,
      },
    },
  },
};

export default {
  components: {
    TinySlider,
  },
  data() {
    setTimeout(console.log('test'), 3000);

    return {
      sliderSettings,
    };
  },
};
