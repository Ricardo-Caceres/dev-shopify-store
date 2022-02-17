import QRious from 'qrious';

export default {
  props: {
    value: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      qr: null,
    };
  },
  mounted() {
    this.qr = new QRious({
      element: this.$el,
      value: this.value,
      size: 160,
    });
  },
  template: '<canvas />',
};
