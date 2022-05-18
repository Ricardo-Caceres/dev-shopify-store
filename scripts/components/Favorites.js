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
    },
  },
};
