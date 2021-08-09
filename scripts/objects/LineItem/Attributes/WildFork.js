import DefaultAttributes from './Default';

/**
 * @typedef Attribute
 * @type {Array}
 * @property {string} 0 - attribute name.
 * @property {*} 1 - default value.
 */

/**
 * Cart attributes
 *
 * @type {Attribute[]}
 */
export default DefaultAttributes.concat([
  ['max_quantity', (lineItem) => {
    // eslint-disable-next-line no-underscore-dangle
    const maxQuantity = lineItem.properties && parseInt(lineItem.properties._max_quantity, 10);
    if (maxQuantity) {
      return maxQuantity;
    }
    return undefined;
  }],
  ['min_weight', 0],
  ['max_weight', 0],
  ['net_weight', 0],
  ['quantity_units_pieces', ''],
  ['price_per_unit', 0],
  ['weight_unit', 'LB'],
  ['product_weight', (lineItem) => {
    let weight;
    if (lineItem.net_weight) {
      weight = lineItem.net_weight;
    } else if (lineItem.min_weight && lineItem.max_weight) {
      weight = `${lineItem.min_weight} - ${lineItem.max_weight}`;
    } else {
      weight = lineItem.min_weight || lineItem.max_weight;
    }
    return `${weight}${lineItem.weight_unit}`;
  }],
  ['product_set', (lineItem) => {
    const { _product_set: productSet = '' } = lineItem.properties || {};
    if (productSet) {
      try {
        return JSON.parse(productSet);
      } catch (exception) {
        window.console.error('Failed to parse line item set');
      }
    }
    return undefined;
  }],
]);
