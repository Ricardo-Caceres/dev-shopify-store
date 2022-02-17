import CustomerRepository from '../objects/Customer/Repository';
import '../../styles/components/_favorites.scss';

const customer = CustomerRepository.getCustomer();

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
  },

  data() {
    return {
      isFavorite: customer.favorites.includes(this.handle),
      loading: false,
    };
  },

  watch: {
    isFavorite(isFavorite) {
      const favorites = isFavorite
        ? customer.favorites.concat(this.handle)
        : customer.favorites.filter((handle) => handle !== this.handle);

      this.loading = true;
      CustomerRepository.setFavorites(favorites)
        .finally(() => {
          this.loading = false;
        });
    },
  },

  methods: {
    toggle() {
      this.isFavorite = !this.isFavorite;
    },
  },
};
