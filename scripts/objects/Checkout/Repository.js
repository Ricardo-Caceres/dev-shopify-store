import axios from 'axios';
import Bugsnag from '@bugsnag/js';
import { checkoutWindowsFactory as checkoutFactory } from './Factory';
import mapLineItems from '../../utilities/mapLineItems';
import { shiftTime } from '../../utilities/shiftTime';

/** @constant {object} checkoutData - Checkout data from Liquid */
const { checkout: checkoutData } = window.theme;

/** @constant {string} singleton - Checkout singleton */
const singleton = checkoutFactory.create(checkoutData);

/**
 * Get checkout singleton
 *
 * @returns {object} Checkout singleton
 */
const getCheckout = () => singleton;

/**
 * Update checkout singleton
 *
 * @param {object} data - Data to update
 * @returns {object} Checkout singleton
 */
const updateCheckout = (data) => Object.assign(singleton, data);

/**
 * Reload checkout data
 *
 * @returns {Promise.<object>} Checkout singleton
 */
const reloadCheckout = () => checkoutFactory.load(singleton, singleton).then(updateCheckout);

/**
 * Checks if the window for this checkout is expired in the shipping origin's timezone
 *
 * @returns {boolean} - Whether the current checkout is expired
 */
const isExpiredWindow = () => {
  const expirationTime = new Date(singleton.attributes?.window_expiration * 1000).getTime();
  const currentTime = shiftTime(Date.now(), singleton.shipping_address?.originTimezone);

  return expirationTime < currentTime;
};

/**
 * Get payment URL for current checkout
 *
 * @returns {Promise.<URL>} Checkout payment URL
 */
const getPaymentUrl = () => {
  const {
    attributes,
    email,
    line_items: lineItems,
    note,
    shipping_address: shippingAddress,
    token: cartToken,
  } = singleton;
  const attributeKeys = [
    'fulfillment_type',
    'gift_message',
    'is_gift',
    'store_id',
    'store_phone',
    'store_hours',
    'user_location',
    'window_end_display_time',
    'window_end_time',
    'window_expiration',
    'window_id',
    'window_start_display_time',
    'window_start_time',
    'window_fulfillment_type',
  ];
  const params = {
    cartToken,
    customAttributes: attributeKeys.map((key) => ({ key, value: String(attributes[key]) })),
    email,
    note,
    lineItems: mapLineItems(lineItems),
    shippingAddress,
  };

  Bugsnag.leaveBreadcrumb('Requesting Checkout', {
    params,
  }, 'request');

  return axios.post('/apps/wildfox/checkout', params)
    .then(({ data: { checkout_url: checkoutUrl } }) => new URL(checkoutUrl));
};

/**
 * Checkout repository API
 */
export default {
  getCheckout,
  getPaymentUrl,
  reloadCheckout,
  updateCheckout,
  isExpiredWindow,
};
