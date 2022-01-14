// MeatMe Adapter
export default (searchData) => {
  const {
    hits,
    ...etc
  } = searchData;

  // adapt here

  const adaptedData = {
    hits,
    ...etc,
  };
  return adaptedData;
};
