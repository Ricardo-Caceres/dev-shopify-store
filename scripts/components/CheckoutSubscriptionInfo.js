import '../../styles/components/_checkout-subscription-info.scss';

export default {
  data() {
    return {
      isOpen: true,
    };
  },
  methods: {
    toggle() {
      this.isOpen = !this.isOpen;
    },
  },
};
