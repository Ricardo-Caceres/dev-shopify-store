import CartRepository from '../objects/Cart/Repository';
import CheckoutFulfillment from './CheckoutFulfillment';
import CheckoutRepository from '../objects/Checkout/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import DeliveryFulfillment from './CheckoutDeliveryFulfillment';
import FormInput from './FormInput';
import FulfillmentOption from './CheckoutFulfillmentOption';
import PickupFulfillment from './CheckoutPickupFulfillment';
import validationConfig from '../utilities/vue/validation';
import WindowPicker from './CheckoutWindowPicker';

import '../../styles/components/_checkout-shipping.scss';

const { stores } = window.theme;

const { store } = CustomerRepository.getCustomer();
/**
 * CheckoutShipping component definition
 * This component collections all information required for checkout
 *
 * @type {object}
 */
export default {
  template: '#checkout-shipping-template',
  components: {
    CheckoutFulfillment,
    DeliveryFulfillment,
    FormInput,
    FulfillmentOption,
    PickupFulfillment,
    WindowPicker,
  },
  props: {
    attributes: Object,
    customer: Object,
    lineItems: Array,
    minOrder: Number,
    subtotalPrice: Number,
    subtotalForDelivery: Number,
    nextStep: Object,
    subscriptionStatus: Boolean,
  },
  provide() {
    return {
      addCoordinates: this.addCoordinatesToAddress,
    };
  },
  validations: {
    shippingAddress: validationConfig.address,
  },
  data() {
    const methods = [{
      available: this.subtotalForDelivery >= this.minOrder,
      type: 'delivery',
      title: this.$t('delivery.title'),
      addressTitle: this.$t('delivery.deliver_to'),
      addressLink: this.$t('delivery.select_address'),
    }];

    if (store.shipping_types.indexOf('in_store_pickup') >= 0) {
      methods.unshift({
        available: true,
        type: 'in_store_pickup',
        title: 'Recoger',
        addressTitle: 'Tu Tienda de Recogida',
        addressLink: 'Cambiar Tienda',
      });
    }

    return {
      fulfillmentType: this.attributes.fulfillment_type,
      giftMessage: '',
      isGift: false,
      note: '',
      shippingAddress: {
        email: this.customer.email || null,
        name: null,
        firstName: null,
        lastName: null,
        address1: null,
        address2: null,
        city: null,
        country: null,
        province: null,
        zip: null,
        phone: null,
        latitude: null,
        longitude: null,
      },
      selectedWindow: null,
      storeId: Number(this.attributes.store_id),
      userLocation: this.attributes.user_location,
      windows: [],
      methods,
      persistentData: [
        'giftMessage',
        'isGift',
        'note',
        'shippingAddress',
        'storeId',
      ],
      loading: false,
      newAddressWithCoordinates: null,
    };
  },
  computed: {
    addressProvider() {
      return this.isPickup ? 'pickup-fulfillment' : 'delivery-fulfillment';
    },
    addressProviderProps() {
      if (this.isPickup) {
        return {
          userLocation: this.userLocation,
        };
      }
      return {
        customer: this.customer,
        shippingAddress: { ...this.shippingAddress },
      };
    },
    noteEnabled() {
      return (this.selectedWindow && !this.isPickup);
    },
    isPickup() {
      return this.fulfillmentType === 'in_store_pickup';
    },
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
    storePhone() {
      return stores[this.storeId].address.phone;
    },
    storeHours() {
      return this.$options.filters.formattedHours(stores[this.storeId].hours);
    },
  },
  watch: {
    fulfillmentType(type) {
      const sharedFields = ['email', 'firstName', 'lastName', 'phone'];
      Object.keys(this.shippingAddress).filter((key) => sharedFields.indexOf(key) < 0)
        .forEach((key) => { this.shippingAddress[key] = null; });
      this.selectedWindow = null;
      // TODO: this.$emit('block-step') --> root: nextStep.disabled = true
      this.nextStep.disabled = true;
      this.windows = [];
      CartRepository.updateAttributes({ fulfillment_type: type });
    },
    shippingAddress(shippingAddress) {
      if (this.customer.id) {
        shippingAddress.email = this.customer.email;
      }

      this.loading = true;
      this.loadWindows(this.fulfillmentType)
        .then((windows) => {
          this.windows = windows;
        })
        .finally(() => {
          /*
            This is required to trigger async validation on the phone number.
            This should be removed when vuelidate is upgraded to V2
             and instead use the $validate function
          */
          this.triggerAsyncValidation();
          this.loading = false;
        });
    },
    selectedWindow(selectedWindow) {
      // TODO: this.$emit('complete-step', action)
      // --> root: currentStep.complete = true;
      // --> nextStep.disabled = false;
      // --> nextStep.action = action;
      this.nextStep.disabled = !(selectedWindow && selectedWindow.available);
      // TODO: selectedWindow.available && pickup form !$v.$invalid ? this.checkout : null
      this.nextStep.action = selectedWindow && selectedWindow.available ? this.checkout : null;
    },
    newAddressWithCoordinates(newAddress) {
      this.shippingAddress = newAddress;
    },
  },
  created() {
    this.persistentData.forEach((key) => {
      const storageKey = `checkout_data_${key}`;
      if (sessionStorage.getItem(storageKey)) {
        try {
          this[key] = JSON.parse(sessionStorage.getItem(storageKey));
        } catch (e) {
          sessionStorage.removeItem(storageKey);
        }
      }
      this.$watch(key, (value) => {
        try {
          sessionStorage.setItem(storageKey, JSON.stringify(value));
        } catch (e) {
          sessionStorage.removeItem(storageKey);
        }
      }, {
        deep: true,
      });
    });

    if (this.methods.length === 1) {
      this.fulfillmentType = this.methods[0].type;
    }
  },
  methods: {
    addCoordinatesToAddress(newAddress) {
      this.newAddressWithCoordinates = newAddress;
    },
    triggerAsyncValidation() {
      return this.$v.$invalid;
    },
    setStore(storeId) {
      this.storeId = storeId;
    },
    loadWindows(fulfillmentType) {
      const data = {
        attributes: {
          fulfillment_type: fulfillmentType,
          store_id: this.storeId,
        },
        shipping_address: this.shippingAddress,
      };
      CheckoutRepository.updateCheckout(data);
      return CheckoutRepository.reloadCheckout().then(({ windows }) => windows);
    },

    checkout() {
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      }

      const statesCodes = {
        'Méx.': 'MEX',
        'Pue.': 'PUE',
        CDMX: 'DF',
      };

      this.shippingAddress.province = Object.keys(statesCodes)
        .find((state) => state === this.shippingAddress.province)
        ? statesCodes[this.shippingAddress.province]
        : this.shippingAddress.province;

      const { email, name, ...shippingAddress } = this.shippingAddress;
      const data = {
        attributes: {
          user_location: this.userLocation,
          fulfillment_type: this.fulfillmentType,
          store_id: this.storeId,
          store_phone: this.storePhone,
          store_hours: this.storeHours,
          is_gift: this.isGift,
          gift_message: this.giftMessage,
          window_id: this.selectedWindow.id,
          window_start_display_time: this.selectedWindow.start_timestamp,
          window_end_display_time: this.selectedWindow.end_timestamp,
          window_start_time: this.selectedWindow.original_start_time,
          window_end_time: this.selectedWindow.original_end_time,
          window_expiration: this.selectedWindow.expiration / 1000,
          window_fulfillment_type: this.selectedWindow.fulfillment_type,
        },
        email: this.customer.email || email,
        note: this.noteEnabled ? this.note : '',
        shipping_address: shippingAddress,
      };
      this.nextStep.disabled = true;
      this.loading = true;

      CartRepository.updateAttributes(data.attributes)
        .then(({ token }) => {
          CheckoutRepository.updateCheckout({ ...data, token });
          return new Promise((resolve, reject) => {
            if (CheckoutRepository.isExpiredWindow()) {
              reject(new Error('windowExpired'));
            } else {
              CheckoutRepository.getPaymentUrl().then(resolve, reject);
              window.checkoutIsLoading = true;
              if (window.checkoutIsLoading) {
                document.querySelector('.checkout-loading').style.display = 'block';
              }
            }
          });
        })
        .then((url) => {
          window.location.href = url.pathname + url.search + url.hash;
          window.checkoutIsLoading = false;
        })
        .catch((...args) => {
          if (args[0] && args[0].message === 'windowExpired') {
            // eslint-disable-next-line no-alert
            alert('The pickup/delivery window you have selected has expired!');
            window.location.reload();

            return;
          }
          // eslint-disable-next-line no-alert
          window.alert('There has been an error');
          window.console.warn(args);
          this.loading = false;
          this.nextStep.disabled = false;
        });
    },
    resetWindow() {
      this.selectedWindow = null;
    },
  },
};
