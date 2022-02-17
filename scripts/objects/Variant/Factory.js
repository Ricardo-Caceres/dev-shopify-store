import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import InventoryProvider from './Providers/Inventory';

/** @constant {Factory} variantFactory - Default variant factory */
const variantFactory = new Factory(DefaultAttributes, [InventoryProvider]);

export default variantFactory;
