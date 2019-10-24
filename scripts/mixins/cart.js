((theme, $) => {
	const CartMixin = {
		data: {
			cart: {
				item_count: 0
			}
		},
		created: function() {
			this.refresh();
		},
		methods: {
			refresh: function() {
				$.post('/cart.json', response => {
					this.cart.item_count = response.item_count;
				});
			}
		}
	}

	theme.mixin = theme.mixin || {};
	theme.mixin.CartMixin = CartMixin;
})(window.theme = window.theme || {}, jQuery);
