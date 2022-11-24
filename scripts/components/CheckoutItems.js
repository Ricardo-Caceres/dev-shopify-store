import '../../styles/components/_checkout-items.scss';

const { locales } = window.theme;

/**
 * CheckoutItems component definition
 * This component renders the checkout items
 *
 * @type {object}
 */
export default {
  template: '#checkout-items-template',
  props: {
    items: Array,
  },
  methods: {
    isTaxItem(item) {
      const { _is_tax: isTaxItem } = item.properties;
      return isTaxItem;
    },
    productPrice(item) {
      const { _price: displayPrice } = item.properties;
      return displayPrice || item.final_price;
    },
    productWeight(product) {
      const weights = [];
      if (product.net_weight) {
        weights.push(product.net_weight);
      } else if (product.min_weight || product.max_weight) {
        weights.push(product.min_weight, product.max_weight);
      }
      const productWeight = weights.filter((weight) => weight).join(' - ');
      return productWeight ? `${product.max_weight ? `${locales.product.approx_weight} ` : ''}${productWeight} ${product.weight_unit}` : productWeight;
    },
    productPricePerUnit(item) {
      if (item.product.net_weight) {
        return this.productPrice(item) / item.product.net_weight;
      }
      if (item.product.max_weight) {
        return this.productPrice(item) / item.product.max_weight;
      }
      return null;
    },
    productPriceByWeight(item) {
      const pricePerUnit = this.productPricePerUnit(item);
      if (pricePerUnit) {
        return `(${this.$options.filters.money(pricePerUnit)}/${item.product.weight_unit})`;
      }
      return '';
    },
    isWeightedProduct(item) {
      const {
        properties: {
          _product_set: isProductBundle,
        },
        product: {
          requires_selling_plan: isMembershipProduct,
        },
      } = item;

      return !isProductBundle && !isMembershipProduct;
    },
    isProductMembership({ product: { requires_selling_plan: isMembershipProduct } }) {
      return isMembershipProduct;
    },
    isVariableWeight(item) {
      return !!item.product.max_weight;
    },
  },
};
