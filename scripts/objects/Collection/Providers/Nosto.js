import uniq from 'lodash/uniq';
import CartRepository from '../../Cart/Repository';
import handleize from '../../../utilities/handleize';
import nostoApi from '../../../libraries/nostoApi';
import { createProducts } from '../../../utilities/productNormalization';

/**
 * @constant {?object} customer - Customer data
 * @constant {string} nostoAccountId - Nosto account ID
 */
const {
  customer,
  settings: { nostoAccountId },
} = window.theme;

const normalizeVariantData = (data) => {
  const {
    available,
    custom_fields: {
      'wildfox-net_weight': netWeight,
    },
    id,
    image_url: imageSrc,
    list_price: compareAtPrice = 0,
    name: title,
    price,
  } = data;

  const [option1, option2, option3] = title.split(' / ');

  return {
    available,
    compare_at_price: Math.round(compareAtPrice * 100),
    id: parseInt(id, 10),
    image: imageSrc ? { src: imageSrc } : null,
    net_weight: parseFloat(netWeight, 10),
    option1,
    option2,
    option3,
    price: Math.round(price * 100),
    title,
  };
};

const getProductOptions = (data) => {
  const { skus: variants } = data;
  const { custom_fields: options, name: title } = variants[0];

  const optionNames = title.split(' / ').map((value) => Object.keys(options).find(
    (key) => options[key] === value,
  ));
  const optionValues = variants.reduce((values, variantData) => {
    Object.entries(variantData.custom_fields).forEach(([key, value]) => {
      if (key in values) {
        values[key].push(value);
      }
    });
    return values;
  }, optionNames.reduce((values, name) => ({ ...values, [name]: [] }), {}));

  return optionNames.filter((name) => optionValues[name].length).map((name, position) => ({
    name,
    position: position + 1,
    values: uniq(optionValues[name]),
  }));
};

/**
 * Normalize Nosto product data
 *
 * @param {object[]} productData - Nosto product data
 * @returns {object[]} Normalized Nosto product data
 */
const normalizeData = (productData) => productData.map((data) => {
  const {
    alternate_image_urls: imageUrls,
    brand: vendor,
    categories: collectionHandles,
    custom_fields: {
      productType: type,
      'wildfox-max_quantity': maxQuantity,
      'wildfox-max_weight': maxWeight,
      'wildfox-min_weight': minWeight,
      'wildfox-price_per_unit': unitPrice,
      'wildfox-net_weight': netWeight,
      'wildfox-product_set': sets,
      'wildfox-product_sub': subtitle,
      'wildfox-quantity_units_pieces': pieces,
      'wildfox-weight_unit': weightUnit,
      'yotpo-richsnippetshtml': yotpoHtml = '',
    },
    date_published: datePublished,
    description,
    image_url: featuredImageUrl,
    name: title,
    product_id: id,
    price,
    skus: variantsData,
    tags1: tags,
    url,
  } = data;

  if (featuredImageUrl) {
    imageUrls.unshift(featuredImageUrl);
  }

  const variants = variantsData.map(normalizeVariantData).map((variantData) => {
    if (!('sku' in variantData)) {
      // Nosto does not return variant SKUs, using product ID instead
      variantData.sku = parseInt(id, 10);
    }
    return variantData;
  });

  const [reviewsCount, reviewsAverage = ''] = yotpoHtml.split('Reviews');

  let productSet;
  let productSetPrice;
  if (sets) {
    try {
      const productSets = JSON.parse(sets);
      productSet = productSets.product_set;
      productSetPrice = productSets.display_price;
    } catch (error) {
      window.console.warn('Could not parse product set:', error, sets);
    }
  }

  return {
    collections: collectionHandles.map((handle) => handleize(handle)),
    description,
    handle: url.split('/').pop(),
    id: parseInt(id, 10),
    images: imageUrls.filter((src) => !src.includes('nft')).map((src) => ({ src })),
    display_price: productSetPrice, // overwrites display_price if it's a product set
    max_quantity: parseFloat(maxQuantity),
    max_weight: parseFloat(maxWeight),
    min_weight: parseFloat(minWeight),
    net_weight: netWeight,
    options: getProductOptions(data),
    pieces,
    price_per_unit: Math.round(parseFloat(unitPrice)
      || (parseFloat(price / netWeight))),
    product_set: productSet,
    published_at: new Date(datePublished),
    reviews_average: Number(reviewsAverage.replace(/\D/g, '')),
    reviews_count: Number(reviewsCount.replace(/\D/g, '')),
    subtitle,
    tags,
    title,
    type,
    variants,
    vendor,
    weight_unit: weightUnit,
  };
});

/**
 * Initialize Nosto session
 *
 * @returns {Promise} Load promise
 */
const initNosto = () => Promise.all([
  CartRepository.getCart(),
  nostoApi.init(nostoAccountId),
]).then(([cart]) => {
  nostoApi.setCart(cart);
  if (customer) {
    nostoApi.setCustomer(customer);
  }
});

/**
 * Nosto products data provider
 *
 * @param {string} page - Page type
 * @param {object} context - Context data object
 * @param {number} context.id - Product ID, required for product page
 * @param {string} context.handle - Collection handle, required for collection page
 * @param {string} context.terms - Search terms, required for search page
 * @param {string} placementId - Nosto placement ID
 * @returns {Promise.<object[]>} Nosto product recommendations data
 */
const loadRecommendations = (page, { id, handle, terms }, placementId) => {
  let promise;

  switch (page) {
    case 'index':
      promise = nostoApi.getHomeRecommendations([placementId]);
      break;
    case 'product':
      promise = nostoApi.getProductRecommendations(String(id), [placementId]);
      break;
    case 'collection':
      promise = nostoApi.getCollectionRecommendations(handle, [placementId]);
      break;
    case 'search':
      promise = nostoApi.getSearchRecommendations(terms, [placementId]);
      break;
    case 'cart':
      promise = nostoApi.getCartRecommendations([placementId]);
      break;
    case '404':
      promise = nostoApi.getNotFoundRecommendations([placementId]);
      break;
    default:
      promise = nostoApi.getGeneralRecommendations([placementId]);
      break;
  }
  return promise.then((recommendations) => {
    if (placementId in recommendations && recommendations[placementId].result_type === 'REAL') {
      return recommendations[placementId];
    }
    return { products: [] };
  }).catch(() => []);
};

/**
 * Inject Nosto tracking URL
 *
 * @param {object[]} products - Nosto products
 * @param {string} resultId - Nosto result ID
 * @returns {object[]} Nosto products
 */
const injectNostoTracking = (products, resultId) => products.map((product) => ({
  ...product,
  url: `${product.url}?nosto=${resultId}`,
}));

/**
 * Nosto collection data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.page - Page type
 * @param {object} params.context - Context data object
 * @param {number} params.context.id - Product ID, required for product page
 * @param {string} params.context.handle - Collection handle, required for collection page
 * @param {string} params.context.terms - Search terms, required for search page
 * @param {string} params.placementId - Nosto placement ID
 * @param {number} params.limit - Page size
 * @returns {Promise.<object[]>} Nosto collection
 */
export default ({
  page, context: { id, handle, terms } = {}, placementId, limit = 10,
}) => initNosto()
  .then(() => loadRecommendations(page, { id, handle, terms }, placementId))
  .then(({
    result_id: resultId,
    products: recommendations,
    title,
  }) => createProducts(normalizeData(recommendations.slice(0, limit)))
    .then((products) => ({
      products: injectNostoTracking(products, resultId),
      products_count: recommendations.length,
      title,
    })));
