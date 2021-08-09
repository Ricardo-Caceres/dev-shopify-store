import { INVENTORY_DENY } from '../../Constants';
import CustomerRepository from '../../Customer/Repository';
import InventoryRepository from '../../Inventory/Repository';
import InventorySet from '../../../utilities/inventorySet';

/**
 * Variant inventory provider
 *
 * @param {string} sku - Variant sku
 * @returns {Promise<object>} Inventory data
 */
export default ({ sku, product_set: productSet }) => {
  const defaults = {
    inventory_management: 'wildfox',
    inventory_policy: INVENTORY_DENY,
    inventory_quantity: 0,
  };
  const { store } = CustomerRepository.getCustomer();
  const storeId = store ? store.id : 0;
  return InventoryRepository.setActiveStoreId(storeId)
    .then(() => InventoryRepository.getActiveStoreInventory()
      .then(({ inventory }) => {
        let inventoryQuantity = inventory[sku];
        if (productSet) {
          const inventories = productSet.map((item) => inventory[item.product_id]);
          inventoryQuantity = new InventorySet(productSet, inventories);
        }
        return {
          ...defaults,
          inventory_quantity: inventoryQuantity,
        };
      }));
};
