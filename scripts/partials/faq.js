($ => {
  $(".faq__question").click(function (){
    var answerBlockId = "#" + $(this).data('faq-block');

    $(this).find('.icon-chevron-up').toggle();
    $(this).find('.icon-chevron-down').toggle();

    $(this).toggleClass("display-answer");
    $(answerBlockId).toggleClass("display-answer");

    //$(answerBlockId).show(400);
  })
})(jQuery);
