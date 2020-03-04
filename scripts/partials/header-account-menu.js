((theme, $) => {
  const header = document.querySelector('.site-header');
  const accountButton = header.querySelector('.header-menu__account-menu--button');
  const accountMenu = header.querySelector('.header-menu__account-menu');

  accountButton.addEventListener('click', () => {
		accountMenu.classList.toggle('header-menu__account-menu--open');
	});

})(window.theme = window.theme || {}, jQuery);
