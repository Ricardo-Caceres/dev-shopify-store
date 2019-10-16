((theme, $) => {
  $(() => {
    $('.js-product-gallery').slick({
      mobileFirst: true,
      slidesToShow: 1,
      centerMode: true,
      centerPadding: '28.6%'
    });
  });
})(window.theme = window.theme || {}, jQuery);
