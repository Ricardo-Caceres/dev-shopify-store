/** @constant {string} */
export const INVENTORY_CONTINUE = 'continue';

/** @constant {string} */
export const INVENTORY_DENY = 'deny';

/** @constant {string} */
export const DEFAULT_TITLE = 'Default Title';

/** @constant {string} */
export const URL_PARAM = 'variant';

/** @constant {string} FREE_SHIP_TAG - General free shipping customer tag */
export const FREE_SHIP_TAG = 'freeship';

/** @constant {string} LEGACY_LOCAL_SHIP_TAG - Legacy free local shipping customer tags */
export const LEGACY_LOCAL_SHIP_TAG = 'freeshiplocal';

/** @constant {string} LEGACY_GROUND_SHIP_TAG - Legacy free ground shipping customer tags */
export const LEGACY_GROUND_SHIP_TAG = 'freeshipground';

/** @constant {string} LEGACY_LOCAL_MEMBERSHIP_HANDLE - Legacy local membership handle */
export const LEGACY_LOCAL_MEMBERSHIP_HANDLE = 'wild-fork-unlimited-local-membership';

/** @constant {string} LEGACY_GROUND_MEMBERSHIP_HANDLE - Legacy ground membership handle */
export const LEGACY_GROUND_MEMBERSHIP_HANDLE = 'wild-fork-unlimited-ground-membership';

/** @constant {Array} MEMBERSHIP_HANDLEs - All membership handles */
export const MEMBERSHIP_HANDLES = [
  LEGACY_GROUND_MEMBERSHIP_HANDLE,
  LEGACY_LOCAL_MEMBERSHIP_HANDLE,
  ...window.theme.settings.subscriptionProducts,
];

/** @constant {string} MEMBERSHIP_PAGE - page for subscription */
export const MEMBERSHIP_PAGE_URL = `/pages/${window.theme.settings.subscription_page}`;

/** @constant {string} FREE_SHIP_MONTHLY_TAG - Monthly free shipping customer tag */
export const FREE_SHIP_MONTHLY_TAG = 'monthly_member';

/** @constant {string} FREE_SHIP_GROUND_YEARLY_TAG - Yearly free shipping customer tag */
export const FREE_SHIP_YEARLY_TAG = 'yearly_member';

/** @constant {string} LOCAL_FULFILLMENT_TYPE - Local fulfillment type value */
export const LOCAL_FULFILLMENT_TYPE = 'local';

/** @constant {string} GROUND_FULFILLMENT_TYPE - Ground fulfillment type value */
export const GROUND_FULFILLMENT_TYPE = 'ground';

/** @constant {string} MEMBERSHIP_TIER_GROUND - Ground unlimited membership */
export const MEMBERSHIP_INTERVAL_MONTHLY = 'unlimited_monthly';

/** @constant {string} MEMBERSHIP_TIER_LOCAL - Local unlimited membership */
export const MEMBERSHIP_INTERVAL_YEARLY = 'unlimited_yearly';

/** @constant {string} LOCAL_SHIPPING_ELIGIBILITY - Qualifies for local unlimited membership */
export const LOCAL_SHIPPING_ELIGIBILITY = 'qualifies_local';

/** @constant {string} GROUND_SHIPPING_ELIGIBILITY - Qualifies for local unlimited membership */
export const GROUND_SHIPPING_ELIGIBILITY = 'qualifies_ground';

/** @constant {Array} PERMITTED_BADGES - All product grade or feature badges */
export const PERMITTED_BADGES = [ // TODO: change badge names on meatme
  'USDA Choice',
  'USDA Prime',
  'Kurobota',
  'Berkshire',
  'USDA Organic',
  'Organic',
  'Organic flame',
  'Grass Fed',
  'Wild Caught',
  'Black Angus',
  'Never Ever',
  'Air Chilled',
  'Wagyu',
  'USDA Prime flame',
];

/** @constant {string} BADGE_PREFIX - badge prefix to match product tags */
export const BADGE_PREFIX = 'badge_collection:';

/** @constant {string} DEFAULT_ZIP_CODE - default zip code assigned on first site visit */
export const DEFAULT_ZIP_CODE = '00000';
