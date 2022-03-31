/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */
import { MEMBERSHIP_HANDLES } from '../../Constants';

/**
 * Custom product attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['pieces', ''],
  ['max_quantity', 0],
  ['max_weight', 0],
  ['min_weight', 0],
  ['net_weight', 0],
  ['named_tags', ''],
  ['product_set', ({ selected_or_first_available_variant: variant }) => {
    const { bundle_product_ids: productSet } = variant.meta?.wildfox || {};

    return productSet ? JSON.parse(productSet) : null;
  }],
  ['is_bundle', false],
  ['subtitle', ''],
  ['reviews_average', 0],
  ['reviews_count', 0],
  ['weight_unit', 'KG'],
  // Depends on net_weight, price
  ['price_per_unit', ({ net_weight: netWeight, price }) => Math.round(price / netWeight)],
  // Depends on max_weight
  ['variable_weight', ({ max_weight: maxWeight }) => !!maxWeight],
  // Depends on net_weight, price, price_per_unit, variable_weight
  ['display_price', ({
    net_weight: netWeight,
    price,
    price_per_unit: unitPrice,
    product_set: productSet,
    selected_or_first_available_variant: variant,
    is_bundle: isBundle,
  }) => {
    if (isBundle) return price;

    if (productSet && variant.meta?.wildfox?.product_set) {
      const productSetInfo = JSON.parse(variant.meta.wildfox.product_set);
      return productSetInfo.display_price;
    }
    return Math.round(netWeight * unitPrice) || price;
  }],
  ['tracking_data', null],
  ['is_membership', ({ handle }) => (MEMBERSHIP_HANDLES.includes(handle))],
];
