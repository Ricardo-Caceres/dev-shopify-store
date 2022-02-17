import CustomerRepository from '../objects/Customer/Repository';

/**
 * AccountSection component definition
 * This component renders the account section UI with content loaded through slots
 *
 * @type {object}
 */
export default {
  template: '#account-section',
  name: 'AccountSection',
  props: {
    sectionId: {
      type: String,
      required: true,
    },
  },
  created() {
    CustomerRepository.setMembershipDetails();
  },
};
