import CustomerRepository from '../objects/Customer/Repository';
import '../../styles/components/_favorites.scss';
/**
 * Favourite component definition
 * This component manages the data necessary for <favorites />
 *
 * @type {object}
 */
export default {
  props: {
    /**
     * Product handle
     */
    handle: {
      type: String,
      required: true,
    },
    btnOnly: {
      type: Boolean,
      required: false,
    },
  },
  data() {
    return {
      customer: CustomerRepository.getCustomer(),
      loading: false,
    };
  },
  computed: {
    customerFavorites() {
      return this.customer.favorites;
    },
    isFavorite() {
      return this.customerFavorites.includes(this.handle);
    },
  },
  methods: {
    toggle() {
      let newFavorites = this.customerFavorites;

      if (this.isFavorite) {
        newFavorites = this.customerFavorites.filter((handle) => handle !== this.handle);
      } else {
        newFavorites.push(this.handle);
      }

      this.loading = true;
      CustomerRepository.setFavorites(newFavorites)
        .finally(() => {
          this.loading = false;
        });

      window.dataLayer.push({
        event: 'add_to_wishlist',
        ecommerce: {
          currency: 'MXN',
          value: this.$parent.lineItem.original_line_price,
          items: [
            {
              item_id: this.$parent.lineItem.sku,
              item_name: this.$parent.lineItem.product_title,
              affiliation: 'Wild Fork Web',
              coupon: '',
              currency: 'MXN',
              discount: this.$parent.lineItem.line_level_total_discount,
              index: 0,
              item_brand: 'Wild Fork',
              item_category: this.$parent.lineItem.product_type,
              item_category2: '',
              item_category3: '',
              item_category4: '',
              item_category5: '',
              item_list_id: this.$parent.lineItem.handle,
              item_list_name: this.$parent.lineItem.title,
              item_variant: '',
              location_id: this.$parent.lineItem.url,
              price: this.$parent.lineItem.price_per_unit,
              quantity: this.$parent.lineItem.quantity,
            }],
        },
      });
    },
  },
};
