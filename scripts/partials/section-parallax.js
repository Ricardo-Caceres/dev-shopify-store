(($) => {
  if ($('.js-rellax').length > 0) {
    var rellax = new Rellax('.js-rellax', {
      speed: 2.5,
      center: true
    });
  }
})(jQuery);
