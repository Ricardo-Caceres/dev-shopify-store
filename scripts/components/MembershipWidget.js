import MembershipForms from './MembershipForms';
import MembershipData from '../mixins/MembershipData';
import productFactory from '../objects/Product/Factory';
import '../../styles/components/_membership-widget.scss';

export default {
  name: 'MembershipWidget',
  mixins: [MembershipData],
  components: {
    MembershipForms,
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
