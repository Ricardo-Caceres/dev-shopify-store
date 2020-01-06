((theme, $) => {
  $(() => {
    function initTestimonals() {
      $('.testimonials').each(function() {
        const $this = $(this);
        const $slider = $this.find('.js-testimonials');
        const $arrows = $this.find('.testimonials__arrows');
        const $dots = $this.find('.testimonials__dots');

        $slider.slick({
          mobileFirst: true,
          slidesToShow: 1,
          autoplay: $slider.data('autoplay-speed') != 0,
          autoplaySpeed: $slider.data('autoplay-speed'),
          arrows: $slider.data('slider-arrows'),
          dots: $slider.data('slider-dots'),
          appendArrows: $arrows,
          appendDots: $dots,
          responsive: [
            {
              breakpoint: 720,
              settings: {
                slidesToShow: $slider.data('slides-to-show')
              }
            }
          ]
        });
      });
    }

    window.addEventListener('shopify:section:load', () => {
      initTestimonals()
    })

    initTestimonals()
  });
})(window.theme = window.theme || {}, jQuery);
