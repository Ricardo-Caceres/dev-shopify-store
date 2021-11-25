import debounce from 'lodash/debounce';
import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import LineItem from './LineItem';
import DeliveryAmount from './DeliveryAmount';
import getMinDeliveryPrice from '../utilities/getMinDeliveryPrice';

const { settings } = window.theme;

/**
 * Cart form component definition
 * This component renders a cart form
 *
 * @type {object}
 */
export default {
  components: {
    LineItem,
    DeliveryAmount,
  },
  props: {
    /**
     * Cart data singleton
     *
     * @type {object}
     */
    cart: Object,
  },
  /**
   * @typedef {object} CartFormData
   * @property {string} note - Cart note
   */
  /**
   * Cart form data
   *
   * @returns {CartFormData} Component instance data
   */
  data() {
    return {
      note: this.cart.note,
      customer: CustomerRepository.getCustomer(),
    };
  },
  computed: {
    canCheckout() {
      return this.cart.items.filter(
        (item) => !settings.subscriptionProducts.includes(item.handle),
      ).length > 0;
    },
    minOrderPrice() {
      return getMinDeliveryPrice(settings, this.customer.store);
    },
    locationServed() {
      if (!this.customer.location) {
        return null;
      }
      return this.customer?.store?.shipping_eligibility;
    },
  },
  watch: {
    /**
     * Update cart note
     *
     * @param {string} note - Cart note
     */
    note(note) {
      this.updateNoteDelayed(note);
    },
  },

  methods: {
    /**
     * Update line item
     *
     * @param {number} index - Line item index
     * @param {object} update - Data to update
     */
    updateItem(index, update) {
      const item = { ...this.cart.items[index], ...update };
      this.cart.items.splice(index, 1, item);

      const { key: id, quantity, properties } = item;
      if ('properties' in update) {
        CartRepository.changeItem({ id, quantity, properties });
      } else if ('quantity' in update) {
        CartRepository.updateItems([{ id, quantity }]);
      }
    },
    /**
     * Delayed update of cart note
     *
     * @param {string} note - Cart note
     */
    updateNoteDelayed: debounce((note) => CartRepository.updateNote(note), 500),
  },
};
