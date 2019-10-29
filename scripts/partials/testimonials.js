((theme, $) => {
  $(() => {
    $('.testimonials').each(function() {
      const $this = $(this);
      const $slider = $this.find('.testimonials__slider');
      const $arrows = $this.find('.testimonials__arrows');
      const $dots = $this.find('.testimonials__dots');

      $slider.slick({
        mobileFirst: true,
        slidesToShow: $slider.data('slides-to-show'),
        autoplay: $slider.data('autoplay-speed') != 0,
        autoplaySpeed: $slider.data('autoplay-speed'),
        arrows: $slider.data('slider-arrows'),
        dots: $slider.data('slider-dots'),
        appendArrows: $arrows,
        appendDots: $dots,
        responsive: [
          {
            breakpoint: 720
          }
        ]
      });
    });
  });
})(window.theme = window.theme || {}, jQuery);
