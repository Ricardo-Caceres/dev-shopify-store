((theme, $) => {
  $(() => {

    const $galleries = $('.js-product-gallery');
    const slides = $galleries.find('.js-gallery-slide').get();

    slides.forEach(slide => {
      let $slide = $(slide);

      slide.addEventListener('mouseenter', () => {
        $slide.zoom({
          on: 'click',
          url: slide.dataset.zoom,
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

    $galleries.slick({
      mobileFirst: true,
      slidesToShow: 1,
      dots: true,
      responsive: [
        {
          breakpoint: slides.length < 2 ? 960 : 720,
          settings: {
            centerMode: true,
            centerPadding: '28.6%',
          }
        }
      ]
    });
  });
})(window.theme = window.theme || {}, jQuery);
