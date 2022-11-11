/*
* With the given restriction of Shopify we need to parse that data via a page view.
* So given this hurdle we parse the data provided by the merchant via
the promo tile section and map the data into the promo attributes.
* This provider is used in the FacetCollection and injects the data via
the promo key within the resultsCache[page] object.
*/

import axios from 'axios';
import Factory from '../../Factory';
import PromoAttributes from '../Attributes/Default';

/** @constant {string} collectionsUrl - Base product URL */
const { routes: { collectionsUrl } } = window.theme;

const createPromos = (promosData) => {
  const promoFactory = new Factory(PromoAttributes);
  return promosData.map((data) => promoFactory.create(data));
};

/**
 * Promo data provider
 *
 * @param {object} params - Custom parameters
 * @param {string} params.handle - Collection handle
 * @returns {object} - Promo Data
 */

export default (collection) => axios.get(`${collectionsUrl}/${collection.handle}?view=promos&action=parse`)
  .then(({ data }) => {
    const promoRawData = new DOMParser().parseFromString(data, 'application/xml');
    const promoData = promoRawData.documentElement.textContent;
    let promosParsed = [];

    try {
      promosParsed = JSON.parse(promoData);
    } catch (error) {
      window.console.error('Could not parse promos XML:', error);
    }

    const promosFiltered = promosParsed.filter((promo) => promo.collection === collection.handle);
    return { promos: createPromos(promosFiltered) };
  });
