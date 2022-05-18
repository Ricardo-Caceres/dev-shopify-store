import axios from 'axios';
import TinySlider from 'vue-tiny-slider';
import SlideUpDown from 'vue-slide-up-down';
import CustomerRepository from '../objects/Customer/Repository';
/**
 * HIW Delivery instance options
 */
export default {
  name: 'HiwDelivery',
  components: {
    SlideUpDown,
    TinySlider,
  },
  data: {
    customer: CustomerRepository.getCustomer(),
    isStoreDetailsOpen: false,
    isDeliveryWindowsOpen: false,
    isPickupOpen: false,
    isMapOpen: false,
    isMobilePickupOpen: false,
    isMobileMapOpen: false,
    sliderControls: ['<svg width="1024" height="1024" viewBox="0 0 1024 1024"><path d="M649.92 827.52l-314.88-307.2 331.52-323.84 22.4 23.040-308.16 300.8 291.52 284.16-22.4 23.040z"></path></svg>', '<svg width="1024" height="1024" viewBox="0 0 1024 1024"><path d="M374.080 196.48l314.88 307.2-331.52 323.84-22.4-23.040 308.16-300.8-291.52-284.16 22.4-23.040z"></path></svg>'],
  },
  computed: {
    fastestAvailableShipping() {
      return this.customer.store ? this.customer.store.fastest_shipping : '';
    },
    // for single tile/map layout
    onlyPickup() {
      return this.customer.store
        && this.customer.store.is_pickup_available && !this.customer.store.is_delivery_available;
    },
    onlyDelivery() {
      const { store } = this.customer;
      return store && store.is_delivery_available && !store.is_pickup_available;
    },
    shouldMapOpen() {
      return this.isPickupOpen && !this.onlyDelivery;
    },
    todayHours() {
      let today = new Date().getUTCDay();

      if (today === 0) {
        today = 6;
      } else {
        today -= 1;
      }

      let openMorning = this.customer.store.hours[today].start_time;
      let openEvening = this.customer.store.hours[today].end_time;

      if (openMorning.charAt(0) === '0') {
        openMorning = openMorning.substr(1);
      }

      if (openMorning.split(':')[0] < 12 || openMorning.split(':')[0] === 24) {
        openMorning += 'am';
      } else {
        openMorning = `${openMorning.split(':')[0] - 12}:${openMorning.split(':')[1]}pm`;
      }

      if (openEvening.split(':')[0] < 12 || openEvening.split(':')[0] === 24) {
        openEvening += 'am';
      } else {
        openEvening = `${openEvening.split(':')[0] - 12}:${openEvening.split(':')[1]}pm`;
      }

      return `${openMorning} - ${openEvening}`;
    },
  },
  methods: {
    openPickup() {
      this.isPickupOpen = !this.isPickupOpen;
    },
    openMap() {
      this.isMapOpen = !this.isMapOpen;
    },
    changeZip() {
      const openModal = new CustomEvent('open-modal');
      window.dispatchEvent(openModal);
    },
    submitForm(event) {
      const formData = new URLSearchParams(
        new FormData(event.target),
      ).toString();

      axios.post('//manage.kmail-lists.com/ajax/subscriptions/subscribe', formData, {
        headers: {
          'content-type': 'application/x-www-form-urlencoded',
          'cache-control': 'no-cache',
        },
      });
    },
  },
};
