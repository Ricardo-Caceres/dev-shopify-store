import {
  FREE_SHIP_MONTHLY_TAG,
  FREE_SHIP_YEARLY_TAG,
  MEMBERSHIP_INTERVAL_MONTHLY,
  MEMBERSHIP_INTERVAL_YEARLY,
  LEGACY_LOCAL_SHIP_TAG,
  LEGACY_GROUND_SHIP_TAG,
} from '../../Constants';

/**
 * @typedef {string} AttributeName - Attribute name
 * @typedef {Function|*} AttributeDefault - Attribute default value
 * @typedef {Array.<AttributeName, AttributeDefault>} Attribute - Attribute definition
 */

/**
 * Custom customer attributes
 *
 * @type {Attribute[]}
 */
export default [
  ['location', ''],
  ['store', null],
  ['favorites', []],
  ['previously_ordered', []],
  ['membership_tier', ({ tags }) => {
    if (tags.includes(FREE_SHIP_MONTHLY_TAG)) {
      return MEMBERSHIP_INTERVAL_MONTHLY;
    }
    if (tags.includes(FREE_SHIP_YEARLY_TAG)) {
      return MEMBERSHIP_INTERVAL_YEARLY;
    }
    return '';
  }],
  ['is_unlimited_monthly', ({ membership_tier: tier }) => tier === MEMBERSHIP_INTERVAL_MONTHLY],
  ['is_unlimited_yearly', ({ membership_tier: tier }) => tier === MEMBERSHIP_INTERVAL_YEARLY],
  ['is_modern_member', ({ membership_tier: membershipTier }) => membershipTier !== ''],
  ['is_legacy_member', ({ tags }) => (tags.includes(LEGACY_LOCAL_SHIP_TAG) || tags.includes(LEGACY_GROUND_SHIP_TAG))],
  ['is_member', ({ is_modern_member: isModernMember, is_legacy_member: isLegacyMember }) => isModernMember || isLegacyMember],
  ['active_membership_id', null],
  ['membership_expiration_date', null],
];
