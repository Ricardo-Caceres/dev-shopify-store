import loadScript from '../utilities/loadScript';

// Nosto stub to queue requests while the API loads
window.nostojs = window.nostojs || (
  (cb) => { (window.nostojs.q = window.nostojs.q || []).push(cb); }
);

/** @constant {object} promiseCache - Cached requests */
const promiseCache = {};

/**
 * Initialize Nosto API
 *
 * @param {string} accountID - Nosto account ID
 * @returns {Promise.<Function>} Promise to nostojs API
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-setting-up#including-the-script|[Nosto Techdocs] Setting up: Including the script}
 */
const init = (accountID) => {
  if (!(accountID in promiseCache)) {
    promiseCache[accountID] = loadScript(`//connect.nosto.com/include/${accountID}`)
      .then(() => {
        window.nostojs((api) => {
          api.setAutoLoad(false);
        });
        return window.nostojs;
      });
  }
  return promiseCache[accountID];
};

/**
 * Set cart session data
 *
 * @param {object} cart - Cart data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-managing-sessions#setting-the-cart|[Nosto Techdocs] Managing Sessions: Setting the cart}
 */
const setCart = (cart) => {
  window.nostojs((api) => {
    api.defaultSession().setCart({
      items: cart.items.map((lineItem) => ({
        name: lineItem.product_title,
        price_currency_code: cart.currency,
        product_id: `${lineItem.product_id}`,
        quantity: lineItem.quantity,
        sku_id: `${lineItem.variant_id}`,
        unit_price: lineItem.final_price / 100,
      })),
    });
  });
};

/**
 * Set customer session data
 *
 * @param {object} customer - Customer data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-managing-sessions#setting-the-customer|[Nosto Techdocs] Managing Sessions: Setting the customer}
 */
const setCustomer = (customer) => {
  window.nostojs((api) => {
    api.defaultSession().setCustomer({
      customer_reference: customer.reference_number,
      email: customer.email,
      first_name: customer.first_name,
      last_name: customer.last_name,
      newsletter: customer.accepts_marketing,
    });
  });
};

/**
 * Load Nosto recommendations
 *
 * @param {Array} params - Page event parameters
 * @param {string} params.event - Page event name
 * @param {Array} params.context - Page event context
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 */
const loadRecommendations = (
  { event, context }, placements = [],
) => new Promise((resolve, reject) => {
  window.nostojs((api) => {
    api.defaultSession()[event](...context).setPlacements(
      placements.length ? placements : api.placements.getPlacements(),
    ).load()
      .then(({ recommendations }) => resolve(recommendations))
      .catch((error) => reject(error));
  });
});

/**
 * Load home page recommendations
 *
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-viewing-the-homepage|[Nosto Techdocs] Tracking Events: Upon viewing the homepage}
 */
const loadHome = (placements) => loadRecommendations(
  { event: 'viewFrontPage', context: [] },
  placements,
);

/**
 * Load product page recommendations
 *
 * @param {string} productId - Current product ID
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-viewing-a-product|[Nosto Techdocs] Tracking Events: Upon viewing a product}
 */
const loadProduct = (productId, placements) => loadRecommendations(
  { event: 'viewProduct', context: [productId] },
  placements,
);

/**
 * Load collection page recommendations
 *
 * @param {string} categoryPath - Current category path
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-viewing-a-collection|[Nosto Techdocs] Tracking Events: Upon viewing a collection}
 */
const loadCollection = (categoryPath, placements) => loadRecommendations(
  { event: 'viewCategory', context: [categoryPath] },
  placements,
);

/**
 * Load search results page recommendations
 *
 * @param {string} terms - Current search terms
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-doing-a-search|[Nosto Techdocs] Tracking Events: Upon doing a search}
 */
const loadSearch = (terms, placements) => loadRecommendations(
  { event: 'viewCategory', context: [terms] },
  placements,
);

/**
 * Load cart page recommendations
 *
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-starting-a-checkout|[Nosto Techdocs] Tracking Events: Upon starting a checkout}
 */
const loadCart = (placements) => loadRecommendations(
  { event: 'viewCart', context: [] },
  placements,
);

/**
 * Load thank you page recommendations
 *
 * @param {object} order - Order data (see documentation for format)
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-placing-an-order|[Nosto Techdocs] Tracking Events: Upon placing an order}
 */
const loadThankYou = (order, placements) => loadRecommendations(
  { event: 'addOrder', context: [order] },
  placements,
);

/**
 * Load 404 page recommendations
 *
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-viewing-a-page-that-was-not-found-404|[Nosto Techdocs] Tracking Events: Upon viewing a page that was not found (404)}
 */
const loadNotFound = (placements) => loadRecommendations(
  { event: 'viewNotFound', context: [] },
  placements,
);

/**
 * Load general page recommendations
 *
 * @param {string[]} placements - Nosto placements IDs
 * @returns {Promise.<object>} Nosto product recommendations data
 * @see {@link https://docs.nosto.com/techdocs/apis/frontend/implementation-guide-session-api/spa-basics-tracking-events#upon-viewing-a-general-page|[Nosto Techdocs] Tracking Events: Upon viewing a general page}
 */
const loadOther = (placements) => loadRecommendations(
  { event: 'viewOther', context: [] },
  placements,
);

/**
 * Nosto recommendations API
 */
export default {
  init,
  setCart,
  setCustomer,
  getHomeRecommendations: loadHome,
  getProductRecommendations: loadProduct,
  getCollectionRecommendations: loadCollection,
  getSearchRecommendations: loadSearch,
  getCartRecommendations: loadCart,
  getThankYouRecommendations: loadThankYou,
  getNotFoundRecommendations: loadNotFound,
  getGeneralRecommendations: loadOther,
};
