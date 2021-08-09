import Factory from '../objects/Factory';
import ProductAttributes from '../objects/Product/Attributes/WildFork';
import VariantAttributes from '../objects/Variant/Attributes/Default';
// import VariantInventory from '../objects/Variant/Providers/Inventory';

const productFactory = new Factory(ProductAttributes);
const variantFactory = new Factory(VariantAttributes);

/**
 * Convert an Algolia product hit into a Shopify product
 *
 * @param {object[]} productData - Algolia products
 * @returns {object[]} Shopify products
 */
const normalizeData = (productData) => productData.map((product) => {
  const { meta: metafields = {} } = product;
  if (!('wildfox' in metafields)) {
    metafields.wildfox = {};
  }
  if (!('yotpo' in metafields)) {
    metafields.yotpo = {};
  }

  // Algolia only indexes the featured image but we want atleast 2 images to
  // show on product tiles, merge the image from Algolia, and the alternate
  // image from the metafield into an images array
  const images = [];

  const { image } = product;
  const { alternate_img_url: altImage } = metafields.wildfox;

  if (image) {
    images.push({
      src: image,
    });
  }

  if (altImage) {
    images.push({
      src: altImage,
    });
  }

  // Turn the product set/bundle metafields into objects
  const { bundle_product_ids: bundles } = metafields.wildfox;
  if (bundles) {
    metafields.wildfox.bundle_product_ids = JSON.parse(bundles);
  }

  const { product_set: sets } = metafields.wildfox;
  if (sets) {
    metafields.wildfox.product_set = JSON.parse(sets);
  }

  return {
    ...product,
    price: Math.round(product.price * 100),
    compare_at_price: Math.round(product.compare_at_price * 100),
    metafields,
    images,
    variants: [{
      ...product,
      id: parseInt(product.objectID, 10),
      selected: true,
    }],
  };
});

/**
 * Create product entities
 *
 * @param {Array} productsData - Array of raw product data
 * @returns {object[]} Hydrated product entities
 */
const createProducts = (productsData) => Promise.all(productsData
  .map((productData) => productFactory.load(productData)
    .then((product) => Promise.all(product.variants
      .map((variantData) => variantFactory
        .load(variantData, { sku: variantData.sku, product_set: product.product_set })
        .then((variant) => Object.assign(variantData, variant)))).then(() => product))));

export {
  normalizeData,
  createProducts,
};
