import TinySlider from 'vue-tiny-slider';

import '../../styles/components/_slider.scss';

const sliderSettings = {
  dates: {
    items: 2,
    gutter: 8,
    controls: true,
    controlsContainer: '#arrows_dates',
    loop: false,
    nav: false,
    responsive: {
      480: {
        items: 2,
      },
      720: {
        items: 4,
      },
    },
  },
};

const items = {
  one: {
    title: 'text one',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In risus est, rutrum nec euismod vel, venenatis in quam. Sed venenatis varius ligula vitae elementum.',
    image: 'https://placehold.co/400',
  },
  two: {
    title: 'text two',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In risus est, rutrum nec euismod vel, venenatis in quam. Sed venenatis varius ligula vitae elementum.',
    image: 'https://placehold.co/400',
  },
  three: {
    title: 'text three',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In risus est, rutrum nec euismod vel, venenatis in quam. Sed venenatis varius ligula vitae elementum.',
    image: 'https://placehold.co/400',
  },
  four: {
    title: 'text four',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In risus est, rutrum nec euismod vel, venenatis in quam. Sed venenatis varius ligula vitae elementum.',
    image: 'https://placehold.co/400',
  },
};

export default {
  template: '#text-slider',
  components: {
    TinySlider,
  },
  data() {
    return {
      sliderSettings,
      items,
    };
  },
  computed: {},
  created() {},
  methods: {},
};
