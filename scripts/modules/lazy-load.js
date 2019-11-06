((theme, $) => {
  $(() => {
    const lazy_selectors = '.js-lazy-load';

    // Only enable the lazy loaded if there's atleast one lazy section background
    let first_lazyload = document.querySelector(lazy_selectors);
    if (first_lazyload) {
      new LazyLoad({
        elements_selector: lazy_selectors,
        threshold: 300
      });
    }
  });
})(window.theme = window.theme || {}, jQuery);
