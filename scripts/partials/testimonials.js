((theme, $) => {
  $(() => {

    const $testimonials = $('.js-testimonials');

    $testimonials.slick({
      mobileFirst: true,
      slidesToShow: 1,
      dots: true,
      responsive: [
        {
          breakpoint: 720
        }
      ]
    });
  });
})(window.theme = window.theme || {}, jQuery);
