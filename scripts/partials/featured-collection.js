((theme, $) => {
  $(() => {
    $('.featured-collection').each(function() {
      const $this = $(this);
      const $slider = $this.find('.js-featured-collection');
      const $arrows = $this.find('.featured-collection__arrows');

      $slider.slick({
        infinite: true,
        centerMode: true,
        mobileFirst: true,
        slidesToShow: 1,
        autoplay: $slider.data('autoplay-speed') != 0,
        autoplaySpeed: $slider.data('autoplay-speed'),
        arrows: true,
        appendArrows: $arrows,
        centerPadding: '100px',
        responsive: [
          {
            breakpoint: 720,
            settings: {
              slidesToShow: $slider.data('slides-to-show'),
              slidesToScroll: 1,
              centerMode: false,
            }
          }
        ]
      });
    });
  });
})(window.theme = window.theme || {}, jQuery);
