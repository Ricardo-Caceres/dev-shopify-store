import GoogleRepository from '../objects/Google/Repository';
import PickupAddress from './CheckoutPickupAddress';
import StoresMap from './CheckoutStoresMap';
import StoreRepository from '../objects/Store/Repository';

import '../../styles/components/_checkout-pickup-fulfillment.scss';

/**
 * CheckoutPickupFulfillment component definition
 * This component renders the address selector for fulfillment by pickup
 *
 * @type {object}
 */
export default {
  template: '#checkout-pickup-fulfillment',
  components: {
    PickupAddress,
    StoresMap,
  },
  props: {
    userLocation: String,
    validating: Boolean,
  },
  data() {
    this.userLocation = this.userLocation === '72756' ? '72757' : this.userLocation;
    return {
      geolocation: this.geocode(this.userLocation),
      stores: [],
      storesToShow: 3,
      showMap: false,
      loading: true,
      mapsApi: null,
    };
  },
  computed: {
    loadedStores() {
      return this.stores.slice(0, this.storesToShow);
    },
    busy() {
      return this.loading || this.validating;
    },
  },
  created() {
    GoogleRepository.getMapsApi().then((api) => {
      this.mapsApi = api;
    });
    this.geolocation
      .then((position) => StoreRepository.findStores({ ...position, radius: 3000 }))
      .then((stores) => {
        this.stores = stores.filter((store) => store.shipping_types.indexOf('in_store_pickup') > -1);
        this.loading = false;
      });
  },
  methods: {
    geocode(postalCode) {
      return GoogleRepository.getGeocoder().then(
        (geocoder) => new Promise((resolve, reject) => {
          geocoder.geocode(
            { componentRestrictions: { country: 'MX', postalCode } },
            (results, status) => {
              if (status === 'OK') {
                const { lat, lng } = results[0].geometry.location;
                resolve({ latitude: lat(), longitude: lng() });
              } else {
                window.console.warn(`Geocode was not successful for the following reason: ${status}`);
                reject();
              }
            },
          );
        }),
      );
    },
    onSelectStore(store) {
      const { phone, zip_code: zip, ...addressData } = store.address;
      addressData.name = store.name ? `Wild Fork - ${store.name}` : '';
      addressData.storeId = store.id;
      addressData.originTimezone = store.time_zone;
      addressData.zip = zip;
      addressData.subscriptionEligible = false;
      this.$emit('select-address', addressData);
    },
  },
};
