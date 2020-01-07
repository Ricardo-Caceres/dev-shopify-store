($ => {
  $(".faq__question").click(function (){
    var answerBlockId = "#" + $(this).data('faq-block');

    $(this).toggleClass("display-answer");
    $(answerBlockId).toggleClass("display-answer");

    //$(answerBlockId).show(400);
  })
})(jQuery);
