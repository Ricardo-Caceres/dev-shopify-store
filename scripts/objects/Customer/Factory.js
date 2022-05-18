import Factory from '../Factory';
import DefaultAttributes from './Attributes/Default';
import WildForkAttributes from './Attributes/WildFork';
import SubscriptionProvider from './Providers/SubscriptionProvider';

/** @constant {Array} customerAttributes - Default customer attributes */
const customerAttributes = DefaultAttributes.concat(WildForkAttributes);

/** @constant {Factory} customerSubscriptionFactory - Default customer factory with subscription */
export const customerSubscriptionFactory = new Factory(customerAttributes, [SubscriptionProvider]);

/** @constant {Factory} customerFactory - Default customer factory */
const customerFactory = new Factory(customerAttributes);

export default customerFactory;
