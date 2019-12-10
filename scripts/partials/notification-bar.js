((theme, $) => {
  let notificationBar;

  function onScroll() {
    notificationBar.classList.add('hide');
    window.removeEventListener('scroll', onScroll);
  }

  function init() {
    notificationBar = document.querySelector('.js-notification-bar')

    if (notificationBar) {
      window.addEventListener('scroll', onScroll);
    }
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
