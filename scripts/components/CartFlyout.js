import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import DeliveryAmount from './DeliveryAmount';
import CartForm from './CartForm';
import RemovedItems from './RemovedItems';
import getMinDeliveryPrice from '../utilities/getMinDeliveryPrice';

import '../../styles/components/_flyout.scss';

const { settings } = window.theme;

/**
 * Header instance options
 */
export default {
  components: {
    CartForm,
    DeliveryAmount,
    RemovedItems,
  },
  props: {
    cartProp: {
      type: Object,
      required: true,
    },
    closeCart: {
      type: Function,
      required: true,
    },
  },
  data() {
    return {
      cart: CartRepository.setPartialCart(this.cartProp),
      isCartOpen: false,
      customer: CustomerRepository.getCustomer(),
    };
  },
  created() {
    CartRepository.getCart().then((cart) => {
      this.cart = cart;
    });
  },
  computed: {
    canCheckout() {
      window.cartItems = this.cart;
      return this.cart.items.filter(
        (item) => !settings.subscriptionProducts.includes(item.handle),
      ).length > 0;
    },
    locationServed() {
      if (!this.customer.location) {
        return null;
      }
      return this.customer?.store?.shipping_eligibility;
    },
    displayCartCount() {
      return (this.cart.item_count > 100)
        ? '+99'
        : this.cart.item_count;
    },
    subtotal() {
      return this.cart.items.reduce((sum, {
        properties: { _price }, quantity,
      }) => sum + _price * quantity, 0);
    },
    minOrderPrice() {
      return getMinDeliveryPrice(settings, this.customer.store);
    },
  },
};
