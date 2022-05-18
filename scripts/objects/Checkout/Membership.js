import axios from 'axios';

/** @constant {string} accessToken - Storefront API access token */
const { settings: { storefront_api_access_token: accessToken } } = window.theme;

/** @constant {string} accessToken - Storefront API endpoint */
const apiEndpoint = '/api/unstable/graphql.json';

/**
 * Query the Storefront API
 *
 * @param {object} data - Request data
 * @returns {Promise.<object>} Promise to response data
 */
const queryApi = (data) => axios({
  url: apiEndpoint,
  method: 'post',
  headers: {
    'X-Shopify-Storefront-Access-Token': accessToken,
  },
  data,
}).then((response) => response.data);

/**
 * @typedef {object} MembershipPlan
 * @property {string} sellingPlanId - Membership selling plan ID
 * @property {string} variantId - Membership variant ID
 */
/**
 * Get membership variant ID and selling plan ID
 *
 * @param {string} productHandle - Membership product handle
 * @returns {Promise.<MembershipPlan>} Promise to membership plan
 */
const getMembershipPlan = (productHandle) => {
  const query = `query membershipProduct($productHandle: String!) {
    productByHandle(handle: $productHandle) {
      sellingPlanGroups(first:1) {
        edges {
          node {
            name
            options {
              name
              values
            }
            sellingPlans(first: 3) {
              edges {
                node {
                  id
                  name
                  description
                  recurringDeliveries
                  options {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
      variants(first: 1) {
        edges {
          node {
            id
          }
        }
      }
    }
  }`;

  const variables = {
    productHandle,
  };

  return queryApi({ query, variables }).then(({ data }) => {
    const {
      productByHandle: {
        sellingPlanGroups: {
          edges: [{
            node: {
              sellingPlans: {
                edges: [{
                  node: {
                    id: sellingPlanId,
                  },
                }],
              },
            },
          }],
        },
        variants: {
          edges: [{
            node: {
              id: variantId,
            },
          }],
        },
      },
    } = data;
    return { sellingPlanId, variantId };
  });
};

/**
 * Create cart and get checkout URL
 *
 * @param {MembershipPlan} membershipPlan - Membership plan
 * @returns {Promise.<string>} Promise to checkout URL
 */
const createCart = ({ sellingPlanId, variantId: merchandiseId }) => {
  const query = `mutation cartCreateMutation($cartInput: CartInput) {
    cartCreate(input: $cartInput) {
      cart {
        checkoutUrl
      }
    }
  }`;

  const variables = {
    cartInput: {
      attributes: [
        {
          key: 'is_membership_checkout',
          value: 'true',
        },
      ],
      lines: [
        {
          quantity: 1,
          merchandiseId,
          sellingPlanId,
        },
      ],
    },
  };

  return queryApi({ query, variables }).then(({ data }) => {
    const { cartCreate: { cart: { checkoutUrl } } } = data;
    return checkoutUrl;
  });
};

/**
 * Load membership plan, create cart, and get checkout URL
 *
 * @param {string} productHandle - Membership product handle
 * @returns {Promise.<string>} Promise to checkout URL
 */
const buyMembership = (productHandle) => getMembershipPlan(productHandle).then(createCart);

/**
 * Membership repository API
 */
export default {
  buyMembership,
  createCart,
  getMembershipPlan,
};
