export const retrievePersistentTrackingData = () => JSON.parse(window.localStorage.getItem('algolia_tracking'));

export const getTrackingData = (
  searchResults = retrievePersistentTrackingData(),
) => {
  if (!searchResults) return null;

  const { queryID = null, index = null } = searchResults;
  const trackingData = {
    queryID,
    index,
  };
  return trackingData;
};

export const persistTrackingData = (product) => {
  const { tracking_data: trackingData } = product;
  if (trackingData?.queryID) {
    window.localStorage.setItem(
      'algolia_tracking',
      JSON.stringify(trackingData),
    );
  }
};

export const trackProductViewed = (product) => {
  // const objectID = product.variants[0].id;

  window.product = product;
  window.dataLayer = window.dataLayer || [];
  // window.dataLayer.push({
  //   event: 'product_viewed',
  //   queryID: product?.tracking_data?.queryID,
  //   index: product?.tracking_data?.index,
  //   objectIDs: objectID.toString(),
  // });
};

export const trackProductAddedToCart = (product) => {
  // const objectID = product.variants[0].id;
  window.product = product;
  window.dataLayer = window.dataLayer || [];
  // window.dataLayer.push({
  //   event: 'product_added_to_cart',
  //   queryID: product?.tracking_data?.queryID,
  //   index: product?.tracking_data?.index,
  //   objectIDs: objectID.toString(),
  // });
};

export const trackPurchase = (data) => {
  window.tracker = data;
  window.dataLayer = window.dataLayer || [];
  // window.dataLayer.push({
  //   event: 'product_purchased',
  //   data,
  // });
};
