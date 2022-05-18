import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import InventoryRepository from '../objects/Inventory/Repository';

import '../../styles/components/_removed-items.scss';

const customer = CustomerRepository.getCustomer();

/**
 * A component to display items that have
 * gone out of stock and were removed
 * from the cart
 */
export default {
  data() {
    return {
      removedItems: [],
      validationOccured: false,
    };
  },
  computed: {
    removedItemCount() {
      return this.removedItems.reduce((acc, cur) => acc + cur.unavailable, 0);
    },
    subscriptionServed() {
      return !customer.store || customer.store.subscription_eligible;
    },
  },
  created() {
    this.validateCart();
  },
  methods: {
    validateCart() {
      // Only validate the cart once
      if (this.validationOccured) {
        return;
      }

      this.validationOccured = true;
      CartRepository.getCart().then(({ items }) => {
        InventoryRepository.checkStoreInventory(customer?.store?.id, items).then((problems) => {
          if (problems.length) {
            CartRepository.updateItems(problems.map(({ item, unavailable }) => ({
              id: item.id,
              quantity: item.quantity - unavailable,
            }))).then(() => {
              this.removedItems = this.removedItems.concat(problems);
            });
          }
        });
      });
    },
  },
};
