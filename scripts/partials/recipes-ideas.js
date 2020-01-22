((theme, $) => {
  function initRecipesIDeas() {
    $('.js-recipes-ideas').each(function() {
      const $this = $(this);
      const $slider = $this.find('.js-slider');
      const $arrows = $this.find('.js-arrows');

      $slider.slick({
        infinite: true,
        centerMode: true,
        mobileFirst: true,
        slidesToShow: 1,
        autoplay: $slider.data('autoplay-speed') != 0,
        autoplaySpeed: $slider.data('autoplay-speed'),
        arrows: true,
        appendArrows: $arrows,
        centerPadding: '95px',
        responsive: [
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 2,
              centerMode: false,
            }
          },
          {
            breakpoint: 960,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              centerMode: false,
            }
          }
        ]
      });
    });
  }

  window.addEventListener('shopify:section:load', initRecipesIDeas);
  document.addEventListener('DOMContentLoaded', initRecipesIDeas);

})(window.theme = window.theme || {}, jQuery);
