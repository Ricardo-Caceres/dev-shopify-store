import productFactory from '../objects/Product/Factory';
import variantFactory from '../objects/Variant/Factory';
import { getTrackingData } from './algoliaTracking';

/**
 * Convert an Algolia product hit into a Shopify product
 *
 * @param {object[]} results - Algolia search results
 * @returns {object[]} Shopify products
 */
const normalizeData = (results) => results.hits.map((product) => {
  const formattedNamedTags = Object.entries(product.named_tags).map(([key, value]) => `${key}:${value}`);
  const tagsWithNamedTags = product.tags.concat(formattedNamedTags); // adds named_tags from algolia

  const {
    compare_at_price: compareAtPrice,
    image,
    objectID: variantId,
    meta: {
      wildfox: {
        alternate_img_url: altImage,
        img_list: imgList,
        max_quantity: maxQuantity,
        max_weight: maxWeight,
        min_weight: minWeight,
        net_weight: netWeight,
        price_per_unit: unitPrice,
        bundle: bundleName,
        product_set: sets,
        product_sub: subtitle,
        quantity_units_pieces: pieces,
        weight_unit: weightUnit,
      } = {},
      yotpo: {
        reviews_average: reviewsAverage,
        reviews_count: reviewsCount,
      } = {},
    } = {},
    price,
    ...etc
  } = product;

  // Algolia only indexes the featured image but we want at least 2 images to
  // show on product tiles, merge the image from Algolia, and the alternate
  // image from the metafield into an images array
  const images = [];
  if (imgList) {
    const imgURLs = imgList.split(',');
    imgURLs.forEach((img) => images.push({ src: img }));
  } else {
    if (image) {
      images.push({ src: image });
    }
    if (altImage) {
      images.push({ src: altImage });
    }
  }

  let productSet;
  if (sets) {
    try {
      productSet = JSON.parse(sets).product_set;
    } catch (error) {
      window.console.warn('Could not parse product set:', error, sets);
    }
  }

  const isBundle = !!bundleName;

  return {
    ...etc,
    images,
    max_quantity: parseFloat(maxQuantity),
    max_weight: parseFloat(maxWeight),
    min_weight: parseFloat(minWeight),
    net_weight: parseFloat(netWeight),
    tags: tagsWithNamedTags,
    pieces,
    price_per_unit: Math.round(
      parseFloat(unitPrice) || (parseFloat(product.price / netWeight)),
    ),
    is_bundle: isBundle,
    product_set: productSet,
    reviews_average: reviewsAverage,
    reviews_count: reviewsCount,
    subtitle,
    tracking_data: getTrackingData(results),
    variants: [{
      ...product,
      price: Math.round(price * 100),
      compare_at_price: Math.round(compareAtPrice),
      id: parseFloat(variantId),
      selected: true,
    }],
    weight_unit: weightUnit,
  };
});

/**
 * Create product entities
 *
 * @param {Array} productsData - Array of raw product data
 * @returns {object[]} Hydrated product entities
 */
const createProducts = (productsData) => Promise.all(productsData
  .map((productData) => {
    const product = productFactory.create(productData);
    return Promise.all(product.variants
      .map((variantData) => variantFactory
        .load(variantData, { sku: variantData.sku, product_set: product.product_set })
        .then((variant) => Object.assign(variantData, variant)))).then(() => product);
  }));

export {
  normalizeData,
  createProducts,
};
