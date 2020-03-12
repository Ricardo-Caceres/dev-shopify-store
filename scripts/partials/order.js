function initOrders() {
  $('.btn-order-details').click(function() {
    let button_id = $(this).attr('id');
    if ($(this).hasClass('active')) {
      $(this).removeClass('active');
      $('[data-order="' + button_id + '"]').removeClass('active');
      $('[data-order-details="' + button_id + '"]').removeClass('active').slideUp('slow');
    }
    else {
      $(this).addClass('active');
      $('[data-order="' + button_id + '"]').addClass('active');
      $('[data-order-details="' + button_id + '"]').addClass('active').slideDown('slow');
    }
  });

  $('.js-reorder').on('click', function(event) {
		event.preventDefault();
		$(this).closest('.js-order').find('.js-product-atc').trigger('click');
	});
}
