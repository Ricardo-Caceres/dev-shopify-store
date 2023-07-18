import GoogleRepository from '../objects/Google/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import StoreRepository from '../objects/Store/Repository';
import StoreItem from './StoreItem';
import StoreMap from './StoreMap';

import '../../styles/components/_store-locator.scss';
import '../../styles/components/_store.scss';
import '../../styles/components/_store-search.scss';
import '../../styles/components/_stores-list.scss';
import '../../styles/components/_store-360.scss';
import '../../styles/components/_store-map.scss';

const customer = CustomerRepository.getCustomer();

/**
 * Store locator component definition
 * This component manages the data necessary for <trade-area />
 *
 * @type {object}
 */
export default {
  components: {
    StoreItem,
    StoreMap,
  },
  props: {
    apiKey: String,
  },
  /**
   * @typedef {object} StoreLocator
   * @property {?object} geocoder - Geocoder API
   * @property {Array} stores - Stores list
   */
  /**
   * Store Locator data
   *
   * @returns {StoreLocator} Component instance data
   */
  data() {
    console.log('this', this.$t);
    return {
      address: customer.location,
      mapsApi: null,
      geocoder: null,
      stores: [],
      position: {
        latitude: '',
        longitude: '',
        radius: 3,
      },
      distances: [
        {
          value: 3,
          label: `3 ${this.$t('locator.distance_unit')}`,
        },
        {
          value: 5,
          label: `5 ${this.$t('locator.distance_unit')}`,
        },
        {
          value: 10,
          label: `10 ${this.$t('locator.distance_unit')}`,
        },
        {
          value: 25,
          label: `25 ${this.$t('locator.distance_unit')}`,
        },
        {
          value: 50,
          label: `50 ${this.$t('locator.distance_unit')}`,
        },
      ],
      distanceShown: false,
      usedGeolocation: false,
      currentLocation: '',
    };
  },
  computed: {
    resultCount() {
      return this.stores.length;
    },
    selectedDistance() {
      return this.distances.find((distance) => distance.value === this.position.radius);
    },
  },
  watch: {
    geocoder() {
      this.searchStores();
    },
    position: {
      handler() {
        this.getStores();
      },
      deep: true,
    },
    distanceShown(isShown) {
      this.$refs.distanceContent.style.height = isShown ? `${this.$refs.distanceContent.scrollHeight}px` : 0;
    },
  },
  methods: {
    searchStores() {
      this.geocoder.geocode({ componentRestrictions: { country: 'MX', postalCode: this.address } }, (results, status) => {
        this.position.latitude = results[0].geometry.location.lat();
        this.position.longitude = results[0].geometry.location.lng();

        if (status === 'OK') {
          this.usedGeolocation = false;
          this.currentLocation = this.address;
        } else {
          window.console.warn(`Geocode was not successful for the following reason: ${status}`);
        }
      });
    },
    geolocate() {
      navigator.geolocation.getCurrentPosition((position) => {
        this.position.longitude = position.coords.longitude;
        this.position.latitude = position.coords.latitude;
        this.usedGeolocation = true;
      });
    },
    getStores() {
      StoreRepository.findStores({
        latitude: this.position.latitude,
        longitude: this.position.longitude,
        radius: this.position.radius,
      }).then((stores) => {
        this.stores = stores.filter((store) => store.shipping_types.indexOf('in_store_pickup') > -1);
      });
    },
    toggleDistanceDropdown() {
      this.distanceShown = !this.distanceShown;
    },
  },
  mounted() {
    GoogleRepository.getMapsApi()
      .then((mapsApi) => {
        this.mapsApi = mapsApi;
        this.geocoder = new mapsApi.Geocoder();
      }, (error) => {
        window.console.warn(error);
      });
  },
};
