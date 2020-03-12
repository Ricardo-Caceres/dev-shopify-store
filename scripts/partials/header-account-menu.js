((theme, $) => {
  const header = document.querySelector('.site-header');
  const accountButton = header.querySelector('.header-menu__account-menu--button');
  const accountMenu = header.querySelector('.header-menu__account-menu');
  const accountCaret = header.querySelector('.header-menu__account-caret');

  accountButton.addEventListener('click', () => {
    accountMenu.classList.toggle('header-menu__account-menu--open');
    accountCaret.classList.toggle('header-menu__account-caret--open');
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.header-menu__account-menu--open') && !event.target.closest('.header-menu__account-menu--button')) {
      accountMenu.classList.remove('header-menu__account-menu--open');
      accountCaret.classList.remove('header-menu__account-caret--open');
    }
  });

})(window.theme = window.theme || {}, jQuery);
