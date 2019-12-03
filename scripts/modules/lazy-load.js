((theme, $) => {
  $(() => {
    const lazy_selectors = '.js-lazy-load';

    theme.lazy_load_instance = new LazyLoad({
      elements_selector: lazy_selectors,
      threshold: 300
    });
  });
})(window.theme = window.theme || {}, jQuery);
