import axios from 'axios';
import Bugsnag from '@bugsnag/js';
import mapLineItems from '../../../utilities/mapLineItems';
import { shiftTime, unshiftTime } from '../../../utilities/shiftTime';

const apiEndpoint = '/apps/wildfox/available_windows';

const normalizeData = (data, timezone) => data.map((window) => {
  const fulfillmentType = window.fulfillment_type;
  /**
   * Pickup and local fulfillment types use the real time for their windows,
   * taking into account the timezone that the window originates from.
   * Ground air fulfilmment types use a time that is only correct when
   * formatted in the 'America/New_York' timezone
   */
  const timezoneNormalized = fulfillmentType === 'pickup' || fulfillmentType === 'local';
  const renderTimezone = timezoneNormalized ? timezone : undefined;

  /**
   * Shift the start and end times into the browser's timezone for
   * ease of use.
   * For example, if the browser is in Denver (America/Denver), but they
   * are shipping to Chicago (America/Chicago). The windows are in Chicago
   * time, but would show to be an hour off. (3pm in Chicago is 2pm in Denver).
   * Here we shift the 3pm Chicago to 3pm Denver to use native Javascript
   * datetime operations.
   */
  const startTime = shiftTime(window.start_time * 1000, renderTimezone);
  const endTime = shiftTime(window.end_time * 1000, renderTimezone);

  return {
    ...window,
    original_start_time: window.start_time,
    original_end_time: window.end_time,
    start_time: startTime,
    end_time: endTime,
    /**
     * If the time is "wrong" (!timezoneNormalized), it needs to be shifted
     * from the default server timezone of America/New_York
     */
    expiration: !timezoneNormalized
      ? unshiftTime(shiftTime(window.expiration * 1000), timezone) : window.expiration * 1000,
    /**
     * The timestamps are the attributes stores in cart attributes for
     * use in emails. Since we have limited control over time formatting in
     * Shopify and Klaviyo emails (we can't specify which timezone to use
     * for formatting), we must prepare the time here that will appear correct
     * when passed through a formatter hardcoded to EST.
     */
    start_timestamp: timezoneNormalized
      ? unshiftTime(startTime).getTime() / 1000 : window.start_time,
    end_timestamp: timezoneNormalized
      ? unshiftTime(endTime).getTime() / 1000 : window.end_time,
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
