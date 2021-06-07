const createLineItemProperties = ({
  display_price: displayPrice,
  max_quantity: maxQuantity,
  product_set: productSet,
}) => {
  const properties = {
    _price: displayPrice,
  };

  if (maxQuantity) {
    // eslint-disable-next-line no-underscore-dangle
    properties._max_quantity = maxQuantity;
  }

  if (productSet) {
    // eslint-disable-next-line no-underscore-dangle
    properties._product_set = JSON.stringify(productSet);
  }

  return properties;
};

export {
  createLineItemProperties as default,
};
