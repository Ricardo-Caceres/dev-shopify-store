((theme, $) => {
	class HamburgerMenu {
		constructor(container) {
			this.open = container.querySelectorAll('.js-menu-open');
			this.close = container.querySelectorAll('.js-menu-close');
			this.flyout = container.querySelectorAll('.js-main-menu');

			this.open[0].addEventListener('click', () => {
				this.flyout[0].classList.add('is-open');
			});

			this.close[0].addEventListener('click', () => {
				this.flyout[0].classList.remove('is-open');
			});
		}
	}

	$(() => {
		document.querySelectorAll('.js-menu-container').forEach(menu => new HamburgerMenu(menu));
	});
})(window.theme = window.theme || {}, jQuery);
