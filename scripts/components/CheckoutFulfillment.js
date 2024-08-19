import InventoryRepository from '../objects/Inventory/Repository';
import getMinDeliveryPrice from '../utilities/getMinDeliveryPrice';
import DeliveryMap from './DeliveryMap';

import '../../styles/components/_checkout-fulfillment.scss';

const { settings } = window.theme;

/**
 * CheckoutFulfillment component definition
 * This component renders a fulfillment method
 *
 * @type {object}
 */
export default {
  template: '#checkout-fulfillment',
  model: {
    prop: 'shippingAddress',
    event: 'set-address',
  },
  components: {
    DeliveryMap,
  },
  props: {
    shippingAddress: Object,
    customer: Object,
    lineItems: Array,
    method: String,
    storeId: Number,
    subscriptionStatus: Boolean,
    subtotalForDelivery: Number,
    nextStep: Object,
    selectedWindow: Object,
  },
  provide() {
    return {
      addressText: this.addressText,
      changeAddressText: this.updateAddressText,
      clearAddress: this.clearAddress,
      showMap: this.showMap,
    };
  },
  data() {
    return {
      note: '',
      showAddresses: !this.shippingAddress.address1,
      address: { ...this.addressText },
      addressTitle: '',
      validating: false,
      addressText: { ...this.shippingAddress },
      showMap: true,
    };
  },
  watch: {
    showAddresses(showAddresses) {
      if (showAddresses) {
        this.$emit('reset-window');
      }
    },
    address: {
      handler() {
        this.$emit('set-address', { ...this.address });
      },
      deep: true,
    },
    addressText: {
      handler() {
        this.$emit('set-address', { ...this.addressText });

        this.address = { ...this.addressText };
      },
      deep: true,
    },
  },
  mounted() {
    if (this.shippingAddress.zip) {
      const amountLeftForDelivery = this.checkMinDeliveryPrice(
        settings, this.shippingAddress.deliveryType,
      );

      if (amountLeftForDelivery) {
        this.clearAddress();
      } else {
        this.checkInventory(this.storeId)
          .catch((problems) => {
            this.clearAddress();
            this.inventoryProblems(problems, this.shippingAddress, this.method);
          });
      }
    }
    if (this.method === 'in_store_pickup') {
      this.showMap = false;
    }
  },
  methods: {
    updateAddressText(newAddress) {
      this.addressText = { ...newAddress };
    },
    onSelectAddress(addressData) {
      if (this.method === 'in_store_pickup') {
        addressData.firstName = null;
        addressData.lastName = null;
        addressData.phone = null;
        addressData.email = null;
        this.showMap = false;
      } else {
        this.showMap = true;
      }
      const {
        storeId, subscriptionEligible, deliveryType, ...address
      } = addressData;

      this.validating = true;

      if (this.method !== 'in_store_pickup') {
        const amountLeftForDelivery = this.checkMinDeliveryPrice(settings, deliveryType);

        if (amountLeftForDelivery) {
          const detail = { address, amountLeftForDelivery };
          const event = new CustomEvent('delivery-minimum-problem', { detail });

          document.dispatchEvent(event);
          this.validating = false;
          return;
        }
      }

      this.checkInventory(storeId)
        .then(() => {
          this.address = {
            ...this.address, ...address, deliveryType,
          };
          this.showAddresses = !this.showAddresses;
          this.$emit('set-store', storeId);
          this.$emit('set-address', { ...this.address });
        }, (problems) => {
          this.inventoryProblems(problems, address, this.method);
        })
        .finally(() => {
          this.validating = false;
        });
    },
    clearAddress() {
      Object.keys(this.address).forEach((key) => {
        this.address[key] = null;
      });
      this.showAddresses = !this.showAddresses;
      this.$emit('set-address', { ...this.address });
    },
    checkInventory(storeId) {
      return new Promise(
        (resolve, reject) => Promise.all([
          InventoryRepository.checkStoreInventory(storeId, this.lineItems),
        ]).then((problems) => problems.flat())
          .then((problems) => (problems.length ? reject(problems) : resolve())),
      );
    },
    checkMinDeliveryPrice(priceSettings, deliveryType) {
      const minPrice = getMinDeliveryPrice(priceSettings, { delivery_type: deliveryType });
      return this.subtotalForDelivery > minPrice ? 0 : minPrice - this.subtotalForDelivery;
    },
    inventoryProblems(problems, shippingAddress, fulfillmentType) {
      const detail = {
        problems,
        shippingAddress,
        fulfillmentType,
      };
      const event = new CustomEvent('inventory-problems', { detail });
      document.dispatchEvent(event);
    },
    acceptShipping() {
      this.nextStep.action();
    },
  },
};
