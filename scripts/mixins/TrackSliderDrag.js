export default {
  methods: {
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
