/**
 * Logic to handle opening of recovery form on the login/registration page
 * as well as the tabbed menu on mobile
 */

($ => {
  $(() => {
    var $container = $('.js-login-page');

    var $loginForm = $('.js-login-form', $container);
    var $recoveryForm = $('.js-recovery-form', $container);

    var $loginFocus = $('.js-open-focus', $loginForm);
    var $recoveryFocus = $('.js-open-focus', $recoveryForm);

    var $recoverOpen = $('.js-recover-open', $container);
    var $recoverClose = $('.js-recover-close', $container);

    $loginFocus.focus();

    // Open the recovery form while closing the login form
    $recoverOpen.on('click', event => {
      event.preventDefault();

      $loginForm.slideUp();
      $recoveryForm.slideDown();
      $recoveryFocus.focus();
    });

    // Close the recovery form while opening the login form
    $recoverClose.on('click', event => {
      event.preventDefault();

      $recoveryForm.slideUp();
      $loginForm.slideDown();
      $loginFocus.focus();
    });


    var hash = window.location.hash;

    // Allow deep linking to recover password form
    if (hash === '#recover') {
      $recoveryForm.show();
      $loginForm.hide();
    }

    var $tabButtons = $('.js-tab-button', $container);
    var $tabs = $('.js-tab', $container);

    // For each button create a function that hides all
    // tabs while activating its respective tab
    $tabButtons.each((index, element) => {
      var $button = $(element);
      var $target = $($button.data('for'));
      var $focus = $('.js-open-focus', $target).first();

      $button.on('click', () => {
        $tabs.hide();
        $tabButtons.removeClass('active');
        $target.show();
        $button.addClass('active');
        $focus.focus();
      });
    });

    // When resizing show all tabs on desktop
    // or only show the active tab on mobile
    $(window).resize(() => {
      if($(window).width() > theme.layout.md) {
        $tabs.show();
      } else {
        var $target = $($tabButtons.filter('.active').data('for'));
        $tabs.hide();
        $target.show();
      }
    });
  });
})(jQuery);
