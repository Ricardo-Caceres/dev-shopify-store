($ => {
  $('.legacy-article .js-product-slider').each(function(element) {
    $(this).on('afterChange', (event, slick, currentSlide) => {
      var $slide = slick.$slides.filter('.slick-active');
      if ($slide.hasClass('product-video')) {
        $slide.find('video')[0].play();
      }
    }).on('beforeChange', (event, slick, currentSlide) => {
      var $slide = slick.$slides.filter('.slick-active');
      if ($slide.hasClass('product-video')) {
        $slide.find('video')[0].pause();
      }
    }).slick({
      slidesToScroll: 1,
      slidesToShow: 1,
      dots: true,
      arrows: true,
      infinite: true,
      centerMode: false,
      responsive: [
        {
          breakpoint: theme.layout.md,
          settings: {
            centerPadding: '0px',
            arrows: false,
            dots: true,
            infinite: true,
            centerMode: true
          }
        }
      ]
    });
  });

  // Product Image zoom functionality
  // Zoom triggered by a click on the image
  $('.legacy-article .image-zoom').parent().mouseenter(function() {
    $('.image-zoom').parent().zoom({
        on: 'click',
        onZoomIn: () => {
            $(".zoomImg").addClass("zoomed-in");
        },
        onZoomOut: () => {
            $(".zoomImg").removeClass("zoomed-in");
        }
    });
  });

  // The zoomed view stops on mouselease as is on example site.
  // Need to restart it on mouse-enter
  $('.legacy-article .image-zoom').parent().mouseleave(function() {
      $(this).trigger('zoom.destroy');
  });

  $('.legacy-article .js-slide-goto').on('click', function(e) {
    e.preventDefault();
    var $this = $(this);
    var $slider = $($this.data('slick-slider'));

    if ($slider.length) {
      var slide_index = $this.data('slide-index');
      $slider.slick('slickGoTo', slide_index);
    }
  });

  $(document).on('mouseover mouseout', '.js-tile-slider', function(e) {
    const $this = $(this);
    if ($this.hasClass('slick-initialized')) {
      let slide = (e.type === 'mouseover') ? 1 : 0;
      $this.slick('slickGoTo', slide);
    }
  });

  $('.legacy-article .js-tile-slider').each(function(element) {
    const $this = $(this);

    $this.on('init', (event, slick) => {
      $this.on('mouseover mouseout', function (e) {
        if ($this.hasClass('slick-initialized')) {
          let slide = (e.type === 'mouseover' && slick.slideCount > 1) ? 1 : 0;
          $this.slick('slickGoTo', slide);
        }
      });
    }).slick({
      slidesToScroll: 1,
      slidesToShow: 1,
      dots: true,
      arrows: false,
      infinite: true,
      centerMode: false,
      mobileFirst: true
    }).closest('.product-link').on('click', function(e){
      if ($(window).width() < theme.layout.sm)
        e.preventDefault();
    });
  });

})(jQuery);
