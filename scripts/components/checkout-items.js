(function(theme) {

  const id = 'checkout-items';

  const template = '#checkout-items-template';

  const props = {
    items: Array,
  };

  const methods = {
    isWeightVisible(item) {
      return item.properties?._net_weight && !(JSON.parse(item.properties?._product_set).length > 1);
    },
    productPrice(item) {
      return item.properties._display_price || item.final_price;
    },
    productWeight(product) {
      const weights = [];
      if (product.net_weight) {
        weights.push(product.net_weight);
      } else if (product.min_weight || product.max_weight) {
        weights.push(product.min_weight, product.max_weight);
      }
      const weight = weights.filter(weight => weight).join(' - ');
      return weight ? `${product.max_weight ? theme.checkout.locales.product.approx_weight + ' ' : ''}${weight} ${product.weight_unit}` : weight;
    },
    productPricePerUnit(item) {
      if (item.product.net_weight) {
        return this.productPrice(item) / item.product.net_weight;
      }
      if (item.product.max_weight) {
        return this.productPrice(item) / item.product.max_weight;
      };
      return null;
    },
    productPriceByWeight(item) {
      const pricePerUnit = this.productPricePerUnit(item);
      if (pricePerUnit) {
        return `(${this.$options.filters.money(pricePerUnit, {cents: true})}\/${item.product.weight_unit})`;
      }
      return '';
    }
  };

  Vue.component(id, { props, template, methods });

})(window.theme = window.theme || {});
