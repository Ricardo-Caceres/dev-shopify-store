($ => {
  $('.js-scroll-to').click(function(e){
    e.preventDefault();
    const target = $(this).attr('href').split('#')[1];
    const headerHeight = $('.site-header').height();

    $('html, body').animate({
      scrollTop:$('#' + target).offset().top - headerHeight
    }, 'slow');
  });
})(jQuery);
