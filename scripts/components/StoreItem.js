import '../../styles/components/_store.scss';
import Modal from './Modal';

export default {
  components: {
    Modal,
  },
  props: {
    store: {
      type: Object,
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      detailsOpened: false,
      isModalOpen: false,
    };
  },
  computed: {
    todayHours() {
      const today = (new Date().getUTCDay() + 6) % 7;
      const { start_time: opening, end_time: closing } = this.store.hours[today];

      return `${this.$options.filters.processAMPM(opening)} - ${this.$options.filters.processAMPM(closing)}`;
    },
    directionLink() {
      const {
        address: {
          address1, address2, city, zip_code: zip,
        },
      } = this.store;
      const param = encodeURIComponent([address1, address2, city, zip].join(' '));

      return `https://www.google.com/maps/dir/?api=1&destination=${param}`;
    },
  },
  methods: {
    toggleDetails() {
      this.detailsOpened = !this.detailsOpened;
    },
    openModal() {
      this.isModalOpen = true;
    },
  },
};
