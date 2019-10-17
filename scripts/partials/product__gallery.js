((theme, $) => {
  $(() => {

    function initZoom(slide) {

    }
    function setupZoom($slides) {
      $slides.get().forEach(slick_slide => {
        const slide = slick_slide.querySelector('.js-gallery-slide');

        $(slide).zoom({
          on: 'click',
          touch: false,
          url: slide.dataset.zoom,
          magnify: 2,
          onZoomIn: () => {
            slide.classList.add('is-zoomed');
          },
          onZoomOut: () => {
            slide.classList.remove('is-zoomed');
          }
        });
      });
    }

    // Product Image zoom functionality
    // Zoom triggered by a click on the image
    // $('.image-zoom').parent().mouseenter(function() {
    //   $('.image-zoom').parent().zoom({
    //       on: 'click',
    //       onZoomIn: () => {
    //           $(".zoomImg").addClass("zoomed-in");
    //       },
    //       onZoomOut: () => {
    //           $(".zoomImg").removeClass("zoomed-in");
    //       }
    //   });
    // });

    // The zoomed view stops on mouselease as is on example site.
    // Need to restart it on mouse-enter
    // $('.image-zoom').parent().mouseleave(function() {
    //     $(this).trigger('zoom.destroy');
    // });

    document.querySelectorAll('.js-product-gallery .js-gallery-slide').forEach(slide => {
      let $slide = $(slide);
      // slide.addEventListener('mouseenter', () => {
      //     console.log('mouseeneter');
      // });
      slide.addEventListener('mouseenter', () => {
        console.log('mouse enter')
        $slide.zoom({
          on: 'click',
          touch: false,
          url: slide.dataset.zoom,
          magnify: 2,
          onZoomIn: () => {
            slide.classList.add('is-zoomed');
          },
          onZoomOut: () => {
            slide.classList.remove('is-zoomed');
          }
        });
      });
      slide.addEventListener('mouseleave', () => {
        $slide.trigger('zoom.destroy');
        slide.classList.remove('is-zoomed');
      });
    });

    $('.js-product-gallery').on('init breakpoint', function(event, slick) {
      // if (slick.activeBreakpoint) {
      //   setupZoom(slick.$slides);
      // } else {
      //   slick.$slides.find('.js-gallery-slide').trigger('zoom.destroy');
      // }
    }).slick({
      mobileFirst: true,
      slidesToShow: 1,
      dots: true,
      responsive: [
        {
          breakpoint: 720,
          settings: {
            centerMode: true,
            centerPadding: '28.6%',
          }
        }
      ]
    });
  });
})(window.theme = window.theme || {}, jQuery);
