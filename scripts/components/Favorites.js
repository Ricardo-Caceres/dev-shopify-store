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

      const { lineItem } = this.$parent;
      const convertedPrice = lineItem.final_price / 100;
      const numberPrice = Number.parseFloat(convertedPrice).toFixed(2);

      window.dataLayer.push({
        event: 'add_to_wishlist_wf',
        ecommerce: {
          currency: 'MXN',
          value: numberPrice,
          items: [
            {
              item_id: lineItem.sku,
              item_name: lineItem.product_title,
              item_brand: 'Wildfork',
              item_category: lineItem.product_type,
              item_category2: undefined,
              item_category3: undefined,
              item_category4: undefined,
              item_category5: undefined,
              avg_rating: undefined,
              reviews_count: undefined,
              item_variant: `${lineItem.product_weight}`,
              price: numberPrice,
              quantity: '1',
              item_list_id: undefined,
              item_list_name: undefined,
              index: undefined,
              discount: undefined,
              location_id: undefined,
              promotion_id: undefined,
              promotion_name: undefined,
              creative_name: undefined,
              creative_slot: undefined,
              is_in_stock: 'yes',
              cms_id: lineItem.variant_id,
              cms_product_id: lineItem.product_id,
              cms_full_id: lineItem.variant_id,
            }],
        },
      });
    },
  },
};
