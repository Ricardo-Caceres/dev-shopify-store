import axios from 'axios';
import Bugsnag from '@bugsnag/js';
import mapLineItems from '../../../utilities/mapLineItems';
import { shiftTime } from '../../../utilities/shiftTime';

const apiEndpoint = '/apps/meat-me/available_windows';

const normalizeData = (windowData, storeTimezone) => windowData.map((window) => {
  const fulfillmentTypeGround = window.fulfillment_type === 'ground';
  /**
   * Pickup and local fulfillment types use the real time for their windows,
   * taking into account the timezone that the window originates from.
   * Ground air fulfilmment types use a time that is only correct when
   * formatted in the 'America/New_York' timezone
   */
  const renderTimezone = fulfillmentTypeGround ? undefined : storeTimezone;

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

    start_timestamp: startTime.getTime() / 1000,
    end_timestamp: endTime.getTime() / 1000,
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

  // const { stores } = window.theme;
  // console.log('fulfillmentType', fulfillmentType);
  // console.log('storeId', storeId);
  // const { time_zone: storeTimezone } = stores[storeId];

  return axios.post(apiEndpoint, params)
    .then(({ data: { windows } }) => {
      Bugsnag.leaveBreadcrumb('Windows Response', { windows }, 'request');
      const newWindows = createWindows(
        normalizeData(windows, shippingAddress.originTimezone),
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
