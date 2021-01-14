($ => {

  // Label effect for form input
  function floatLabels() {
    if ($(this).val() != '' && $(this).val() != null) {
      $(this).addClass('has-content');
    } else {
      $(this).removeClass('has-content');
    }
  }

  // Allow only numbers for telephone input fields
  $(document).on('keydown', 'input[type=tel]', function(e) {
    if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110]) !== -1 ||
      (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
      (e.keyCode >= 35 && e.keyCode <= 40)) {
        return;
    }
    if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
      e.preventDefault();
    }
  });

  // Format telephone input fields
  $(document).on('keyup','input[type=tel]', function() {
    if ($(this).val() != "") {
      var tel = $(this).val().split("-").join("");
      tel = tel.match(new RegExp('.{1,4}$|.{1,3}', 'g')).join("-");
      $(this).val(tel);
    }
  });

  // Floating label effect
  $('input.text-input, textarea.text-input').each(floatLabels);
  $(document).on('blur.input', 'input.text-input, textarea.text-input', floatLabels);

  $(document).on('click.toggle', '.js-toggle', function() {
    let content_id = $(this).data('toggle-content');
    $(content_id).toggleClass('hidden');
  });

})(jQuery);
