import MembershipTable from './MembershipTable';
import MembershipForm from './MembershipForm';
import MembershipData from '../mixins/MembershipData';
import productFactory from '../objects/Product/Factory';

import '../../styles/components/_membership-widget.scss';

export default {
  mixins: [MembershipData],
  components: {
    MembershipTable,
    MembershipForm,
  },
  data() {
    return {
      arePricesSet: false,
      membershipPrices: {
        monthly: null,
        yearly: null,
      },
    };
  },
  computed: {
    sellingPlanOptionsWithValues() {
      return [
        {
          name: 'monthly',
          displayName: `${this.$options.filters.money(this.membershipPrices.monthly)} / month`,
          info: 'Billed monthly',
          disabled: false,
        },
        {
          name: 'yearly',
          displayName: `${this.$options.filters.money(this.membershipPrices.yearly)} / year`,
          info: `${this.$options.filters.money(this.membershipPrices.yearly / 12)} / month, billed annually`,
          disabled: false,
        },
      ];
    },
  },
  methods: {
    setProductPrices() {
      return Promise.all([
        this.getProductPrice(this.monthlyHandle)
          .then((price) => { this.membershipPrices.monthly = price; }),
        this.getProductPrice(this.yearlyHandle)
          .then((price) => { this.membershipPrices.yearly = price; }),
      ]);
    },
    getProductPrice(handle) {
      return productFactory.load({}, { handle }).then((product) => product.price);
    },
  },
  mounted() {
    this.setProductPrices().then(() => { this.arePricesSet = true; });
  },
};
