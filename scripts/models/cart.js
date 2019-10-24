((theme, $) => {
	class CartVM {
		constructor(vm) {
			this.vm = vm;
			this.fetch();
		}

		fetch() {
			$.post('/cart.json', response => {
				this.vm.cart = response;
			});
		}
	}

	function init() {
		//theme.cartVM = new CartVM(theme.vm);
	}

	$(init);
})(window.theme = window.theme || {}, jQuery);
