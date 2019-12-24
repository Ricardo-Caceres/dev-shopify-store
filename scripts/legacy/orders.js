(($) => {
  $('.js-reorder').on('click', function(event) {
    event.preventDefault();
    $(this).closest('.js-order').find('.js-product-atc').trigger('click');
  });
})(jQuery);
