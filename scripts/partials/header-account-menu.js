((theme, $) => {
  const header = document.querySelector('.js-header');
  if (header) {
    const accountButton = header.querySelector('.js-account-menu__button');
    const accountMenu = header.querySelector('.js-account-menu');

    if (accountButton) {
      accountButton.addEventListener('click', () => {
        accountMenu.classList.toggle('header-menu-item--open');
      });

      document.addEventListener('click', function (event) {
        if (!event.target.closest('.header-menu-item--open') && !event.target.closest('.js-account-menu__button')) {
          accountMenu.classList.remove('header-menu-item--open');
        }
      });
    }
  }

})(window.theme = window.theme || {}, jQuery);
