import MembershipWidget from '../components/MembershipWidget';
import CustomerRepository from '../objects/Customer/Repository';

export default {
  name: 'MembershipTier',
  components: {
    MembershipWidget,
  },
  mounted() {
    document.querySelectorAll('.faq').forEach((element) => {
      element.addEventListener('click', () => {
        element.classList.toggle('active');
      });
    });
  },
  created() {
    CustomerRepository.setMembershipDetails();
  },
};
