((theme, $) => {

	const DEFAULTS = {
		gmaps_key: 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc',
		store_dist: 20, // in miles
	};

	const KEYS = {
		store: 'user_store',
		location: 'user_location'
	};

	class GeolocationEngine {
		constructor() {
			this.data = {};
			// Elements to be updated by a change in the store
			this.elements = {
				store_locator: $('.js-store-locator'),
				store_locator_mobile: $('.js-store-locator-mobile')
			};
			if (theme.cart.content && theme.cart.content.attributes
				&& theme.cart.content.attributes._user_location
				&& !theme.cart.content.attributes.user_location
			) {
				theme.cart.updateAttributes({
					user_location: this.user_location,
					_user_location: null,
				}).done(() => this.updateElements());
			} else {
				this.updateElements();
			}
		}

		get user_location() {
			if (!(KEYS.location in this.data)) {
				this.data[KEYS.location] = this.load(KEYS.location) || (theme.checkout || theme.cart.content).attributes.user_location;
			}
			return this.data[KEYS.location];
		}

		set user_location(value) {
			this.data[KEYS.location] = String(value);
			this.store = null;
			this.persist(KEYS.location, value);
		}

		get store() {
			if (!(KEYS.store in this.data)) {
				this.data[KEYS.store] = this.load(KEYS.store);
			}
			return this.data[KEYS.store];
		}

		set store(value) {
			this.data[KEYS.store] = value;
			this.persist(KEYS.store, value);
		}

		load(key) {
			return JSON.parse(window.localStorage.getItem(key));
		}

		persist(key, value) {
			if (value === null) {
				return window.localStorage.removeItem(key);
			}
			try {
				return window.localStorage.setItem(key, JSON.stringify(value));
			} catch (error) {
			}
		}

		updateCart() {
			const attr = {
				user_location: this.user_location,
				store_id: this.store ? this.store.id : null
			};
			return theme.cart.updateAttributes(attr).fail((e) => console.error(`Couldn't update the store`, e));
		}

		enableStore() {
			if (this.saved_html) {
				this.elements.store_locator.html(this.saved_html);
			}
		}

		disableStore() {
			if (!this.saved_html) {
				this.saved_html = this.elements.store_locator.html();
			}
			this.store = null;
			this.elements.store_locator.html(window.theme.locales.footer.no_store);
			this.elements.store_locator_mobile.html(window.theme.locales.footer.no_store_mobile);
			return this.updateCart();
		}

		// Treat this function as a private function
		// foreach time the zip is searched becomes the user's location
		locateServingStore(zip) {
			// Parse out the first digits in a compound zip code
			let zip_code = String(zip).split('-')[0];

			let params = {
				zip_code: zip_code, // For testing: local: 33166, ground: 33403
				distance: DEFAULTS.store_dist,
			};

			return $.get('/apps/wildfox/locate_store', params)
				.then((data) => {
					let store = data.store;
					// Patch for deprecated store object schema
					store.address = store.address || store;
					return store;
				}, (e) => {
					$(document).trigger('geolocation_noStore', this.user_location);
					throw e;
				});
		}

		// Treat this function as a private function
		// Updates the store in the cart, takes update boolean to update elements on the page that need updating
		setStore(store, update) {
			// Format store hours
			if (store.hours) {
				store.hours_formatted = this.formatStoreHours(store.hours);
			}
			if (store.address.phone) {
				store.address.phone_formatted = theme.utils.formatPhone(store.address.phone);
			}
			this.store = store;

			return this.updateCart().then(() => {
				if (theme.product_vs) {
					// Update variant selectors
					Object.keys(theme.product_vs).forEach(key => {
						theme.product_vs[key].forEach(vs => {
							vs.variant_selector.enableAtc();
						});
					});
				}

				$(document).trigger('geolocation_storeSet', this.store);

				// Update the elements relevant to the updated status
				if (update) {
					this.updateElements();
				}
			});
		}

		formatStoreHours(hours) {
			if (!hours) {
				return [];
			}

			const DAYS_OF_THE_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
			let unformatted_hours = {};
			let formatted_hours = [];
			let parseTime = function(time) {
				let unformatted_hour = parseInt(time.split(':')[0]);
				let hour = (unformatted_hour != 12) ? unformatted_hour % 12 : unformatted_hour;
				let min = time.split(':')[1];
				min = (min === '00') ? '' : ':' + min;
				let meridian = (unformatted_hour % 24 < 12) ? 'AM' : 'PM';

				return `${hour}${min}${meridian}`;
			}

			// Sunday pushed to the end of the array
			if (hours[0].day === 'Sunday') {
				hours.push(hours.shift());
			}

			$.each(hours, function(index, day_of_week) {
				if (!day_of_week.day) {
					return;
				}
				let open = day_of_week.start_time;
				let close = day_of_week.end_time;
				let day = day_of_week.day;
				let open_hour = parseTime(open);
				let close_hour = parseTime(close);
				let todays_hours = `${open_hour} - ${close_hour}`;

				unformatted_hours[todays_hours] = unformatted_hours[todays_hours] || [];
				unformatted_hours[todays_hours].push(day);
			});

			$.each(unformatted_hours, function(hours, days) {
				let formatted_time = '';
				let days_combo = 0;
				let last_combo_day;

				$.each(DAYS_OF_THE_WEEK, function(index, day) {
					let formatted_day = day.slice(0,3);

					if (days.indexOf(day) > -1 && (index + 1) != DAYS_OF_THE_WEEK.length) {
						if (days_combo > 0) {
							last_combo_day = formatted_day;
						} else {
							formatted_time += ((formatted_time.length) ? ', ' : '') + formatted_day;
						}

						++days_combo;
					} else {
						// Add the last day if Sunday
						if ((index + 1) == DAYS_OF_THE_WEEK.length) {
							last_combo_day = formatted_day;
						}

						if (days_combo > 2) {
							formatted_time += ` - ${last_combo_day}`;
						} else if (days_combo > 1) {
							formatted_time += `, ${last_combo_day}`;
						}

						days_combo = 0;
					}
				});

				formatted_time += `: ${hours}`;
				formatted_hours.push(formatted_time)
			});

			return formatted_hours;
		}

		updateElements() {
			$('.js-user-location').html(this.user_location);
			if (this.store) {
				document.querySelectorAll('[data-store]').forEach(element => {
					element.textContent = this.store[element.dataset.store];
				});
				if (this.store.address) {
					document.querySelectorAll('[data-store-address]').forEach(element => {
						element.textContent = this.store.address[element.dataset.storeAddress];
					});
					document.querySelectorAll('.js-store-phone-link').forEach(element => {
						element.href = 'tel:' + this.store.address.phone.replace(/\D/g,'');
					});
				}
			}
		}
	}

	// Global export
	theme.geolocation = new GeolocationEngine();

})(window.theme = window.theme || {}, jQuery);
