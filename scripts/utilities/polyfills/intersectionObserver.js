const observer = (() => {
  if (window.IntersectionObserver) {
    return Promise.resolve(window.IntersectionObserver);
  }

  return import(/* webpackChunkName: "intersection-observer" */ 'intersection-observer').then(() => window.IntersectionObserver);
})();

export default observer;
