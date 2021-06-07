import axios from 'axios';

/**
 * Customer subscription data provider
 *
 * @param {string} email - Customer email
 * @returns {Promise.<object>} Subscription status
 */
export default ({ email }) => axios.get('/apps/wildfox/sub_status', { params: { email } })
  .then(({ data: { subscription_status: status } }) => ({ accepts_marketing: status }));
