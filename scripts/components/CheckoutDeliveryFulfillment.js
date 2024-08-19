import DeliveryAddress from './CheckoutDeliveryAddress';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import GoogleRepository from '../objects/Google/Repository';
import StoreRepository from '../objects/Store/Repository';
import validationConfig from '../utilities/vue/validation';

import '../../styles/components/_checkout-delivery-fulfillment.scss';

/**
 * CheckoutDeliveryFulfillment component definition
 * This component renders the address selector for fulfillment by delivery
 *
 * @type {object}
 */
export default {
  template: '#checkout-delivery-fulfillment',
  components: {
    DeliveryAddress,
    FormInput,
    FormSelect,
  },
  props: {
    customer: Object,
    shippingAddress: Object,
    validating: Boolean,
  },
  validations: {
    address: validationConfig.address,
  },
  data() {
    return {
      addresses: this.customer.addresses || [],
      addressesToShow: 3,
      showAddressForm: !this.customer.id || this.customer.addresses.length === 0,
      address: this.shippingAddress,
      loading: false,
      autocomplete: null,
      autofillMapping: {
        address1: ['route', 'street_number'],
        address2: [],
        city: ['locality'],
        province: ['administrative_area_level_1'],
        country: ['country'],
        zip: ['postal_code'],
      },
      isValidationAllowed: false,
      note: '',
    };
  },
  computed: {
    loadedAddresses() {
      return this.addresses.slice(0, this.addressesToShow);
    },
    busy() {
      return this.loading || this.validating;
    },
    validated() {
      return this.isValidationAllowed;
    },
  },
  watch: {
    showAddressForm: {
      handler(show) {
        if (show && this.address.id !== null) {
          Object.keys(this.autofillMapping).forEach((key) => {
            this.address[key] = null;
          });
          this.address.phone = null;
          this.address.country = 'MX';
        }
        this.triggerAsyncValidation();
      },
      immediate: true,
    },
  },
  created() {
    this.address.country = 'MX';
  },
  mounted() {
    GoogleRepository.getMapsApi().then(this.initAutocomplete);
  },
  methods: {
    triggerAsyncValidation() {
      return this.$v.$invalid;
    },
    /**
     * Save the currently filled address as the shipping address
     */
    saveAddress() {
      this.isValidationAllowed = true;
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }
      this.address.id = null;
      this.selectAddress(this.address);
    },
    /**
     * Take saved address for use as the shipping address
     *
     * @param {object} address - Shopify address
     */
    pickAddress(address) {
      const {
        first_name: firstName,
        last_name: lastName,
        province_code: province,
        country_code: country,
        ...addressData
      } = address;

      // Store first_name with firstName
      if (firstName && lastName) {
        addressData.firstName = firstName;
        addressData.lastName = lastName;
      }

      // Replace province/country names with codes
      if (province) {
        addressData.province = province;
      }

      if (country) {
        addressData.country = country;
      }

      if (!addressData.email && this.customer) {
        addressData.email = this.customer.email;
      }

      this.address = addressData;

      this.$v.$touch();
      if (this.$v.$invalid) {
        this.address.id = null;
        this.showAddressForm = true;
        return;
      }

      this.selectAddress(this.address);
    },
    /**
     * Use the provided store as the shipping address
     *
     * @param {object} address - Shipping address
     */
    selectAddress(address) {
      const { first_name: firstName, last_name: lastName, ...addressData } = address;
      if (!addressData.name) {
        addressData.name = `${this.address.firstName} ${this.address.lastName}`;
      }

      StoreRepository.findStore({ zip: addressData.zip, radius: 100 })
        .then((store) => {
          this.$emit('select-address', {
            ...addressData,
            storeId: store.id,
            originTimezone: store.time_zone,
            subscriptionEligible: store.subscription_eligible,
            deliveryType: store.delivery_type,
          });
        })
        .catch(() => {
          // eslint-disable-next-line no-alert
          alert('Address is not served');
        })
        .finally(() => {
          this.loading = false;
        });
    },
    initAutocomplete(mapsApi) {
      const input = document.getElementById('ShippingAddress1');
      input.placeholder = '';

      // Create the autocomplete object, restricting the search predictions to
      // geographical location types.
      this.autocomplete = new mapsApi.places.Autocomplete(input, { types: ['geocode'] });

      // Avoid paying for data that you don't need by restricting the set of
      // place fields that are returned to just the address components.
      this.autocomplete.setFields(['address_component']);

      // When the user selects an address from the drop-down, populate the
      // address fields in the form.
      this.autocomplete.addListener('place_changed', this.fillInAddress);
    },
    fillInAddress() {
      // Get the place details from the autocomplete object.
      const place = this.autocomplete.getPlace();

      Object.keys(this.autofillMapping).forEach((key) => {
        this.address[key] = this.autofillMapping[key].map((type) => {
          const value = place.address_components.find((component) => component.types[0] === type);
          return value ? value.short_name : value;
        }).filter((value) => value).join(' ');
      });
    },
  },
};
