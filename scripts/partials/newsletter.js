($ => {
  $('.js-klaviyo').on('submit submit_newsletter', function(e) {
    e.preventDefault();
    let $this = $(this);

    let settings = {
      'async': true,
      'crossDomain': true,
      'url': 'https://manage.kmail-lists.com/subscriptions/external/subscribe',
      'method': 'POST',
      'headers': {
        'content-type': 'application/x-www-form-urlencoded',
        'cache-control': 'no-cache'
      },
      'data': $this.serialize()
    };

    $.ajax(settings)
      .done(function (resp) {
        if (resp.success) { // 200 OK success = true
          $this.find('.newsletter-message').html(theme.locales.newsletter.success);
        } else { // 200 OK success = false
          $this.find('.newsletter-message').html(theme.locales.newsletter.error);
        }
      }).fail(function () { // Not 200 OK
        $this.find('.newsletter-message').html(theme.locales.newsletter.error);
      });
  });
})($);
