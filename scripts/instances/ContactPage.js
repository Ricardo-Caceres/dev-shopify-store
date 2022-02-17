import CustomerRepository from '../objects/Customer/Repository';

const customer = CustomerRepository.getCustomer();

/**
 * The main Vue instance for the contact page
 */
export default {
  name: 'ContactPage',
  data: {
    customer,
  },
};
