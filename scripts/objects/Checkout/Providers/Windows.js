import axios from 'axios';
import Bugsnag from '@bugsnag/js';
import mapLineItems from '../../../utilities/mapLineItems';
import { shiftTime, unshiftTime } from '../../../utilities/shiftTime';

const apiEndpoint = '/apps/wildfox/available_windows';

const normalizeData = (windowData, storeTimezone) => windowData.map((window) => {
  const fulfillmentTypeGround = window.fulfillment_type === 'ground';

  /**
   * We capture the timezone of the order's destination address
   *
   * We do not store the timezone for ground orders, because there are no time-based
   * availability windows. Ground orders are delivered at any time within an entire day
   */
  const renderTimezone = fulfillmentTypeGround ? undefined : storeTimezone;

  /**
   * We normalize the delivery/pickup window times shown in checkout if necessary, using
   * the timezones captured in the previous step
   */
  const startTime = shiftTime(window.start_time * 1000, renderTimezone);
  const endTime = shiftTime(window.end_time * 1000, renderTimezone);

  // Fix for WFF-2122: end times set to 23:59 need to be shifted forward by 1 minute
  if (endTime.getMinutes() === 59) {
    endTime.setMinutes(endTime.getMinutes() + 1);
  }

  return {
    ...window,
    original_start_time: window.start_time,
    original_end_time: window.end_time,
    start_time: startTime,
    end_time: endTime,
    expiration: shiftTime(window.expiration * 1000, renderTimezone),
    start_timestamp: renderTimezone ? unshiftTime(startTime).getTime() / 1000 : window.start_time,
    end_timestamp: renderTimezone ? unshiftTime(endTime).getTime() / 1000 : window.end_time,
  };
});

const createWindows = (data) => data;

/**
 * Checkout windows data provider
 *
 * @param {object} params - Custom parameters
 * @param {object} params.attributes - Checkout attributes
 * @param {string} params.attributes.fulfillment_type - Fulfillment type: pickup or delivery
 * @param {number} params.attributes.store_id - Selected store ID
 * @param {Array} params.line_items - Checkout line items
 * @param {object} params.shipping_address - Checkout shipping address
 * @param {string} [params.trigger] - Optional trigger source
 * @returns {Promise} Checkout windows data
 */
export default ({
  attributes: {
    fulfillment_type: fulfillmentType,
    store_id: storeId,
  },
  line_items: lineItems,
  shipping_address: shippingAddress,
  trigger,
}) => {
  const params = {
    customAttributes: [
      { key: 'fulfillment_type', value: String(fulfillmentType) },
      { key: 'store_id', value: String(storeId) },
    ],
    lineItems: mapLineItems(lineItems),
    shippingAddress,
  };
  const { stores } = window.theme;
  const { time_zone: storeTimezone } = stores[storeId];

  return axios.post(apiEndpoint, params)
    .then(({ data: { windows } }) => {
      Bugsnag.leaveBreadcrumb('Windows Response', { windows }, 'request');
      const newWindows = createWindows(
        normalizeData(windows, storeTimezone),
      );
      Bugsnag.leaveBreadcrumb('Providing Windows', { windows }, 'state');
      return newWindows;
    }, (error) => {
      const errorMessage = trigger === 'estimate' ? 'Failed to load estimated windows' : 'Failed to load windows';
      Bugsnag.notify(new Error(errorMessage), (event) => {
        event.severity = 'error';
        event.addMetadata('Response', {
          error,
        });
      });
      return [];
    })
    .then((windows) => ({ windows }));
};
