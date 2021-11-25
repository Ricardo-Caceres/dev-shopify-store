import CartRepository from '../objects/Cart/Repository';
import productFactory from '../objects/Product/Factory';

/**
 * Customer order component definition
 * This component renders a customer order
 *
 * @type {object}
 */
export default {
  data() {
    return {
      showDetails: false,
      orderItems: [],
    };
  },
  mounted() {
    const productForms = Array.from(this.$el.querySelectorAll('.js-can-order'));

    this.orderItems = productForms.map((form) => Object.fromEntries(new FormData(form).entries()));
  },
  methods: {
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    reOrderAll() {
      this.addToCart(this.orderItems);
    },
    reOrderItem(form) {
      const formData = [Object.fromEntries(new FormData(form.target).entries())];

      this.addToCart(formData);
    },
    addToCart(items) {
      CartRepository.addItems(items).then(([lineItem]) => {
        CartRepository.getCart().then((cart) => {
          const cartLineItem = cart.items.find((item) => item.handle === lineItem.handle);

          const {
            handle,
            product_title: title,
            product_id: id,
            quantity_units_pieces: pieces,
            max_weight: maxWeight,
            net_weight: netWeight,
            weight_unit: weightUnit,
            price_per_unit: pricePerUnit,
            final_price: price,
            properties,
          } = cartLineItem;

          const { _price: propertyPrice } = properties || {};

          const product = productFactory.create({
            handle,
            id,
            pieces,
            title,
            price: propertyPrice || price,
            max_weight: maxWeight,
            net_weight: netWeight,
            weight_unit: weightUnit,
            price_per_unit: pricePerUnit === null ? undefined : pricePerUnit,
          });

          const toastEvent = new CustomEvent('toast-success', {
            detail: { cart, lineItem, product },
          });
          window.dispatchEvent(toastEvent);
        });
      });
    },
  },
};
