import CartRepository from '../objects/Cart/Repository';
import productFactory from '../objects/Product/Factory';
import variantFactory from '../objects/Variant/Factory';
import { oosSearchFactory as searchFactory } from '../objects/Search/Factory';
import {
  DEFAULT_ZIP_CODE,
  MEMBERSHIP_HANDLES,
  MEMBERSHIP_PAGE_URL,
} from '../objects/Constants';
import OpenModalAddToCart from '../mixins/OpenModalAddToCart';

/**
 * Customer order component definition
 * This component renders a customer order
 *
 * @type {object}
 */
export default {
  mixins: [OpenModalAddToCart],
  data() {
    return {
      showDetails: false,
      orderItems: [],
      membershipPageUrl: MEMBERSHIP_PAGE_URL,
      membershipHandles: MEMBERSHIP_HANDLES,
      cart: null,
    };
  },
  created() {
    CartRepository.getCart().then((cart) => { this.cart = cart; });
  },
  mounted() {
    const productForms = Array.from(this.$el.querySelectorAll('.js-can-order'));

    this.orderItems = productForms.map((form) => {
      const item = Object.fromEntries(new FormData(form));
      return this.normalizeItemProperties(item);
    });

    this.setOrderItemsInventory();
  },
  methods: {
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    setOrderItemsInventory() {
      this.orderItems.forEach(({ sku, properties: { _product_set: productSet } }, index) => {
        variantFactory.load({}, {
          sku,
          product_set: productSet && JSON.parse(productSet),
        })
          .then(({ inventory_quantity: inventoryQuantity }) => {
            this.orderItems[index].properties.inventory = inventoryQuantity;
          });
      });
    },
    inStock(handle) {
      const lineItem = this.orderItems.find((item) => item.handle === handle);
      if (lineItem?.properties?.inventory) {
        return lineItem.properties.inventory.inventories
          ? lineItem.properties.inventory.inventories.every((quantity) => quantity > 0)
          : lineItem.properties.inventory > 0;
      }
      return false;
    },
    isItemMembership(item) {
      return (MEMBERSHIP_HANDLES.includes(item.handle));
    },
    isProductMembership(handle) {
      return (MEMBERSHIP_HANDLES.includes(handle));
    },
    getLatestItemPrice(itemId, defaultPrice) {
      const latestItem = this.orderItems.filter((item) => item.id === itemId);
      const itemExists = latestItem.length;

      if (itemExists) {
        const { properties: { _price: latestPrice } } = latestItem[0];

        return this.$options.filters.money(latestPrice);
      }

      return this.$options.filters.money(defaultPrice) || '';
    },
    normalizeItemProperties(item) {
      const itemDetails = {
        id: item.id,
        handle: item.handle,
        sku: item.sku,
        properties: { _price: parseInt(item['properties[_price]'], 10) },
        quantity: parseInt(item.quantity, 10),
      };

      const productSetData = item['properties[_product_set]'];
      if (productSetData) {
        // eslint-disable-next-line no-underscore-dangle
        itemDetails.properties._product_set = productSetData;
      }

      if (item['properties[_max_quantity]']) {
        // eslint-disable-next-line dot-notation
        itemDetails.properties['_max_quantity'] = parseInt(item['properties[_max_quantity]'], 10);
      }
      return itemDetails;
    },
    reOrderAll() {
      const itemsMinusMembership = this.orderItems.filter((item) => !this.isItemMembership(item));
      this.addToCart(itemsMinusMembership);
    },
    reOrderItem(form) {
      const item = Object.fromEntries(new FormData(form.target));
      const normalizedItem = this.normalizeItemProperties(item);

      if (this.isItemMembership(normalizedItem)) window.location.href = MEMBERSHIP_PAGE_URL;
      else this.addToCart([normalizedItem]);
    },
    addToCart(items) {
      if (this.cart.attributes.user_location === DEFAULT_ZIP_CODE) {
        this.openTradeAreaModal(items);
      } else {
        CartRepository.addItems(items).then(([lineItem]) => {
          CartRepository.getCart().then((cart) => {
            const cartLineItem = cart.items.find((item) => item.handle === lineItem.handle);

            const {
              handle,
              product_title: title,
              product_id: id,
              quantity_units_pieces: pieces,
              max_weight: maxWeight,
              net_weight: netWeight,
              weight_unit: weightUnit,
              price_per_unit: pricePerUnit,
              final_price: price,
              properties,
              product_set: productSet,
            } = cartLineItem;

            const { _price: propertyPrice } = properties || {};

            const product = productFactory.create({
              handle,
              id,
              pieces,
              title,
              price: propertyPrice || price,
              max_weight: maxWeight,
              net_weight: netWeight,
              weight_unit: weightUnit,
              price_per_unit: pricePerUnit === null ? undefined : pricePerUnit,
              product_set: productSet,
            });

            const toastEvent = new CustomEvent('toast-success', {
              detail: { cart, lineItem, product },
            });
            window.dispatchEvent(toastEvent);
          });
        });
      }
    },
    getCategoryTag(tagsStr) {
      const tags = tagsStr.split(',');
      return tags.filter((tag) => tag.includes('category_'))[0];
    },
    searchParams(prodDetails) {
      const allDetailsAreDefined = Object.values(prodDetails).some((val) => !!val);
      if (!allDetailsAreDefined) return {};

      const { productHandle, productTags, variantId } = prodDetails;
      return {
        productHandle,
        filters: `tags: "${this.getCategoryTag(productTags)}" AND NOT objectID: ${variantId}`,
      };
    },
    showOOSRecommendations(prodDetails) {
      searchFactory.load({}, this.searchParams(prodDetails))
        .then(({ results }) => {
          const detail = { results };
          const getOOSRecommendations = new CustomEvent('get-oos-recommendations', { detail });
          window.dispatchEvent(getOOSRecommendations);
        });
    },
  },
};
