'use strict';

var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) { return typeof obj; } : function (obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; };

var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

// ==============================
//  checkout.js
//  Main file for javascript consolidation. Do not write any javascript in this
//  file! Only include other modules as required.
//  Author: Diff - Foxpod
//  Please review practices documentation before contributing.
// ==============================

// ------------------------------
// MODULES
// ------------------------------
/**
 * UTILITIES LIBRARY
 *
 * @description General global JavaScript utility functions.
 * @namespace utils
 */

(function (theme) {

	/**
  * Class of general JavaScript utilities.
  */
	var Utilities = function () {
		function Utilities() {
			_classCallCheck(this, Utilities);

			// Initialize the handleize and toMoney functions
			this._handleize();
			// Keep track of all unique numbers generated
			this._rendered_numbers = [];
		}

		/**
   * Initializes the handleize function on the String object.
   * Based on {@link https://github.com/nicbou/stringops stringops} by Nicolas Bouliane.
   *
   * @private
   * @memberof Utilities
   */


		_createClass(Utilities, [{
			key: '_handleize',
			value: function _handleize() {
				// UTF to ASCII map. Removes accents.
				var defaultDiacriticsRemovalap = [{ 'base': 'A', 'letters': 'A\u24B6\uFF21\xC0\xC1\xC2\u1EA6\u1EA4\u1EAA\u1EA8\xC3\u0100\u0102\u1EB0\u1EAE\u1EB4\u1EB2\u0226\u01E0\xC4\u01DE\u1EA2\xC5\u01FA\u01CD\u0200\u0202\u1EA0\u1EAC\u1EB6\u1E00\u0104\u023A\u2C6F' }, { 'base': 'AA', 'letters': '\uA732' }, { 'base': 'AE', 'letters': '\xC6\u01FC\u01E2' }, { 'base': 'AO', 'letters': '\uA734' }, { 'base': 'AU', 'letters': '\uA736' }, { 'base': 'AV', 'letters': '\uA738\uA73A' }, { 'base': 'AY', 'letters': '\uA73C' }, { 'base': 'B', 'letters': 'B\u24B7\uFF22\u1E02\u1E04\u1E06\u0243\u0182\u0181' }, { 'base': 'C', 'letters': 'C\u24B8\uFF23\u0106\u0108\u010A\u010C\xC7\u1E08\u0187\u023B\uA73E' }, { 'base': 'D', 'letters': 'D\u24B9\uFF24\u1E0A\u010E\u1E0C\u1E10\u1E12\u1E0E\u0110\u018B\u018A\u0189\uA779' }, { 'base': 'DZ', 'letters': '\u01F1\u01C4' }, { 'base': 'Dz', 'letters': '\u01F2\u01C5' }, { 'base': 'E', 'letters': 'E\u24BA\uFF25\xC8\xC9\xCA\u1EC0\u1EBE\u1EC4\u1EC2\u1EBC\u0112\u1E14\u1E16\u0114\u0116\xCB\u1EBA\u011A\u0204\u0206\u1EB8\u1EC6\u0228\u1E1C\u0118\u1E18\u1E1A\u0190\u018E' }, { 'base': 'F', 'letters': 'F\u24BB\uFF26\u1E1E\u0191\uA77B' }, { 'base': 'G', 'letters': 'G\u24BC\uFF27\u01F4\u011C\u1E20\u011E\u0120\u01E6\u0122\u01E4\u0193\uA7A0\uA77D\uA77E' }, { 'base': 'H', 'letters': 'H\u24BD\uFF28\u0124\u1E22\u1E26\u021E\u1E24\u1E28\u1E2A\u0126\u2C67\u2C75\uA78D' }, { 'base': 'I', 'letters': 'I\u24BE\uFF29\xCC\xCD\xCE\u0128\u012A\u012C\u0130\xCF\u1E2E\u1EC8\u01CF\u0208\u020A\u1ECA\u012E\u1E2C\u0197' }, { 'base': 'J', 'letters': 'J\u24BF\uFF2A\u0134\u0248' }, { 'base': 'K', 'letters': 'K\u24C0\uFF2B\u1E30\u01E8\u1E32\u0136\u1E34\u0198\u2C69\uA740\uA742\uA744\uA7A2' }, { 'base': 'L', 'letters': 'L\u24C1\uFF2C\u013F\u0139\u013D\u1E36\u1E38\u013B\u1E3C\u1E3A\u0141\u023D\u2C62\u2C60\uA748\uA746\uA780' }, { 'base': 'LJ', 'letters': '\u01C7' }, { 'base': 'Lj', 'letters': '\u01C8' }, { 'base': 'M', 'letters': 'M\u24C2\uFF2D\u1E3E\u1E40\u1E42\u2C6E\u019C' }, { 'base': 'N', 'letters': 'N\u24C3\uFF2E\u01F8\u0143\xD1\u1E44\u0147\u1E46\u0145\u1E4A\u1E48\u0220\u019D\uA790\uA7A4' }, { 'base': 'NJ', 'letters': '\u01CA' }, { 'base': 'Nj', 'letters': '\u01CB' }, { 'base': 'O', 'letters': 'O\u24C4\uFF2F\xD2\xD3\xD4\u1ED2\u1ED0\u1ED6\u1ED4\xD5\u1E4C\u022C\u1E4E\u014C\u1E50\u1E52\u014E\u022E\u0230\xD6\u022A\u1ECE\u0150\u01D1\u020C\u020E\u01A0\u1EDC\u1EDA\u1EE0\u1EDE\u1EE2\u1ECC\u1ED8\u01EA\u01EC\xD8\u01FE\u0186\u019F\uA74A\uA74C' }, { 'base': 'OI', 'letters': '\u01A2' }, { 'base': 'OO', 'letters': '\uA74E' }, { 'base': 'OU', 'letters': '\u0222' }, { 'base': 'OE', 'letters': '\x8C\u0152' }, { 'base': 'oe', 'letters': '\x9C\u0153' }, { 'base': 'P', 'letters': 'P\u24C5\uFF30\u1E54\u1E56\u01A4\u2C63\uA750\uA752\uA754' }, { 'base': 'Q', 'letters': 'Q\u24C6\uFF31\uA756\uA758\u024A' }, { 'base': 'R', 'letters': 'R\u24C7\uFF32\u0154\u1E58\u0158\u0210\u0212\u1E5A\u1E5C\u0156\u1E5E\u024C\u2C64\uA75A\uA7A6\uA782' }, { 'base': 'S', 'letters': 'S\u24C8\uFF33\u1E9E\u015A\u1E64\u015C\u1E60\u0160\u1E66\u1E62\u1E68\u0218\u015E\u2C7E\uA7A8\uA784' }, { 'base': 'T', 'letters': 'T\u24C9\uFF34\u1E6A\u0164\u1E6C\u021A\u0162\u1E70\u1E6E\u0166\u01AC\u01AE\u023E\uA786' }, { 'base': 'TZ', 'letters': '\uA728' }, { 'base': 'U', 'letters': 'U\u24CA\uFF35\xD9\xDA\xDB\u0168\u1E78\u016A\u1E7A\u016C\xDC\u01DB\u01D7\u01D5\u01D9\u1EE6\u016E\u0170\u01D3\u0214\u0216\u01AF\u1EEA\u1EE8\u1EEE\u1EEC\u1EF0\u1EE4\u1E72\u0172\u1E76\u1E74\u0244' }, { 'base': 'V', 'letters': 'V\u24CB\uFF36\u1E7C\u1E7E\u01B2\uA75E\u0245' }, { 'base': 'VY', 'letters': '\uA760' }, { 'base': 'W', 'letters': 'W\u24CC\uFF37\u1E80\u1E82\u0174\u1E86\u1E84\u1E88\u2C72' }, { 'base': 'X', 'letters': 'X\u24CD\uFF38\u1E8A\u1E8C' }, { 'base': 'Y', 'letters': 'Y\u24CE\uFF39\u1EF2\xDD\u0176\u1EF8\u0232\u1E8E\u0178\u1EF6\u1EF4\u01B3\u024E\u1EFE' }, { 'base': 'Z', 'letters': 'Z\u24CF\uFF3A\u0179\u1E90\u017B\u017D\u1E92\u1E94\u01B5\u0224\u2C7F\u2C6B\uA762' }, { 'base': 'a', 'letters': 'a\u24D0\uFF41\u1E9A\xE0\xE1\xE2\u1EA7\u1EA5\u1EAB\u1EA9\xE3\u0101\u0103\u1EB1\u1EAF\u1EB5\u1EB3\u0227\u01E1\xE4\u01DF\u1EA3\xE5\u01FB\u01CE\u0201\u0203\u1EA1\u1EAD\u1EB7\u1E01\u0105\u2C65\u0250' }, { 'base': 'aa', 'letters': '\uA733' }, { 'base': 'ae', 'letters': '\xE6\u01FD\u01E3' }, { 'base': 'ao', 'letters': '\uA735' }, { 'base': 'au', 'letters': '\uA737' }, { 'base': 'av', 'letters': '\uA739\uA73B' }, { 'base': 'ay', 'letters': '\uA73D' }, { 'base': 'b', 'letters': 'b\u24D1\uFF42\u1E03\u1E05\u1E07\u0180\u0183\u0253' }, { 'base': 'c', 'letters': 'c\u24D2\uFF43\u0107\u0109\u010B\u010D\xE7\u1E09\u0188\u023C\uA73F\u2184' }, { 'base': 'd', 'letters': 'd\u24D3\uFF44\u1E0B\u010F\u1E0D\u1E11\u1E13\u1E0F\u0111\u018C\u0256\u0257\uA77A' }, { 'base': 'dz', 'letters': '\u01F3\u01C6' }, { 'base': 'e', 'letters': 'e\u24D4\uFF45\xE8\xE9\xEA\u1EC1\u1EBF\u1EC5\u1EC3\u1EBD\u0113\u1E15\u1E17\u0115\u0117\xEB\u1EBB\u011B\u0205\u0207\u1EB9\u1EC7\u0229\u1E1D\u0119\u1E19\u1E1B\u0247\u025B\u01DD' }, { 'base': 'f', 'letters': 'f\u24D5\uFF46\u1E1F\u0192\uA77C' }, { 'base': 'g', 'letters': 'g\u24D6\uFF47\u01F5\u011D\u1E21\u011F\u0121\u01E7\u0123\u01E5\u0260\uA7A1\u1D79\uA77F' }, { 'base': 'h', 'letters': 'h\u24D7\uFF48\u0125\u1E23\u1E27\u021F\u1E25\u1E29\u1E2B\u1E96\u0127\u2C68\u2C76\u0265' }, { 'base': 'hv', 'letters': '\u0195' }, { 'base': 'i', 'letters': 'i\u24D8\uFF49\xEC\xED\xEE\u0129\u012B\u012D\xEF\u1E2F\u1EC9\u01D0\u0209\u020B\u1ECB\u012F\u1E2D\u0268\u0131' }, { 'base': 'j', 'letters': 'j\u24D9\uFF4A\u0135\u01F0\u0249' }, { 'base': 'k', 'letters': 'k\u24DA\uFF4B\u1E31\u01E9\u1E33\u0137\u1E35\u0199\u2C6A\uA741\uA743\uA745\uA7A3' }, { 'base': 'l', 'letters': 'l\u24DB\uFF4C\u0140\u013A\u013E\u1E37\u1E39\u013C\u1E3D\u1E3B\u017F\u0142\u019A\u026B\u2C61\uA749\uA781\uA747' }, { 'base': 'lj', 'letters': '\u01C9' }, { 'base': 'm', 'letters': 'm\u24DC\uFF4D\u1E3F\u1E41\u1E43\u0271\u026F' }, { 'base': 'n', 'letters': 'n\u24DD\uFF4E\u01F9\u0144\xF1\u1E45\u0148\u1E47\u0146\u1E4B\u1E49\u019E\u0272\u0149\uA791\uA7A5' }, { 'base': 'nj', 'letters': '\u01CC' }, { 'base': 'o', 'letters': 'o\u24DE\uFF4F\xF2\xF3\xF4\u1ED3\u1ED1\u1ED7\u1ED5\xF5\u1E4D\u022D\u1E4F\u014D\u1E51\u1E53\u014F\u022F\u0231\xF6\u022B\u1ECF\u0151\u01D2\u020D\u020F\u01A1\u1EDD\u1EDB\u1EE1\u1EDF\u1EE3\u1ECD\u1ED9\u01EB\u01ED\xF8\u01FF\u0254\uA74B\uA74D\u0275' }, { 'base': 'oi', 'letters': '\u01A3' }, { 'base': 'ou', 'letters': '\u0223' }, { 'base': 'oo', 'letters': '\uA74F' }, { 'base': 'p', 'letters': 'p\u24DF\uFF50\u1E55\u1E57\u01A5\u1D7D\uA751\uA753\uA755' }, { 'base': 'q', 'letters': 'q\u24E0\uFF51\u024B\uA757\uA759' }, { 'base': 'r', 'letters': 'r\u24E1\uFF52\u0155\u1E59\u0159\u0211\u0213\u1E5B\u1E5D\u0157\u1E5F\u024D\u027D\uA75B\uA7A7\uA783' }, { 'base': 's', 'letters': 's\u24E2\uFF53\xDF\u015B\u1E65\u015D\u1E61\u0161\u1E67\u1E63\u1E69\u0219\u015F\u023F\uA7A9\uA785\u1E9B' }, { 'base': 't', 'letters': 't\u24E3\uFF54\u1E6B\u1E97\u0165\u1E6D\u021B\u0163\u1E71\u1E6F\u0167\u01AD\u0288\u2C66\uA787' }, { 'base': 'tz', 'letters': '\uA729' }, { 'base': 'u', 'letters': 'u\u24E4\uFF55\xF9\xFA\xFB\u0169\u1E79\u016B\u1E7B\u016D\xFC\u01DC\u01D8\u01D6\u01DA\u1EE7\u016F\u0171\u01D4\u0215\u0217\u01B0\u1EEB\u1EE9\u1EEF\u1EED\u1EF1\u1EE5\u1E73\u0173\u1E77\u1E75\u0289' }, { 'base': 'v', 'letters': 'v\u24E5\uFF56\u1E7D\u1E7F\u028B\uA75F\u028C' }, { 'base': 'vy', 'letters': '\uA761' }, { 'base': 'w', 'letters': 'w\u24E6\uFF57\u1E81\u1E83\u0175\u1E87\u1E85\u1E98\u1E89\u2C73' }, { 'base': 'x', 'letters': 'x\u24E7\uFF58\u1E8B\u1E8D' }, { 'base': 'y', 'letters': 'y\u24E8\uFF59\u1EF3\xFD\u0177\u1EF9\u0233\u1E8F\xFF\u1EF7\u1E99\u1EF5\u01B4\u024F\u1EFF' }, { 'base': 'z', 'letters': 'z\u24E9\uFF5A\u017A\u1E91\u017C\u017E\u1E93\u1E95\u01B6\u0225\u0240\u2C6C\uA763' }];

				// Generate the diacritics map to replace accented characters.
				var diacriticsMap = {};
				for (var i = 0; i < defaultDiacriticsRemovalap.length; i++) {
					var letters = defaultDiacriticsRemovalap[i].letters.split("");

					for (var j = 0; j < letters.length; j++) {
						diacriticsMap[letters[j]] = defaultDiacriticsRemovalap[i].base;
					}
				}

				/**
     * Replaces accented characters with their non-accented counterparts.<br>
     * Based on {@link https://github.com/nicbou/stringops stringops} by Nicolas Bouliane.
     *
     * @param {boolean} [remove=false] - Whether to remove unicode characters that are not mapped to a non-accented characters.
     * 	This includes all non-ascii characters.
     * @param {string} [replacement=Empty string] - The replacement character(s) to use for invalid characters.
     * @returns {string} String without accents.
     * @memberof Utilities
     * @example
     * // returns 'My accented string$.'
     * 'My áccentéd string$.'.noAccents();
     */
				String.prototype.noAccents = function (remove, replacement) {
					// x00-x7E is the ASCII character range
					var withoutAccents = this.replace(/[^\u0000-\u007E]/g, function (ch) {
						return diacriticsMap[ch] || ch;
					});

					replacement = replacement || '';

					if (remove) {
						withoutAccents = withoutAccents.replace(/[^\u0000-\u007E]/g, replacement);
					}

					return withoutAccents;
				};

				/**
     * Returns a "handleized" version of a string suitable for URLs and file names.<br>
     * Based on {@link https://github.com/nicbou/stringops stringops} by Nicolas Bouliane.
     *
     * @param {string} [seperator=-] - The character to use as a separator.
     * @param {string} [replacement=Empty string] - The replacement character(s) to use for invalid characters.
     * @returns {string} The handleized string.
     * @memberof Utilities
     * @example
     * var myString = 'My áccentéd string$.';
     *
     * // returns 'my-accented-string'
     * myString.handleize();
     *
     * // returns 'my_accented_string##'
     * myString.handleize('_', '#');
     */
				String.prototype.handleize = function (separator, replacement) {
					var slug;
					separator = separator || '-';
					replacement = replacement || '';
					slug = this.noAccents(true, replacement).trim().replace(/[^a-z0-9\s-]/ig, replacement).replace(/\s/ig, separator);

					return slug.toLowerCase();
				};
			}

			/**
    * Mimics the Liquid handleize filter in JavaScript
    * requires the stringpos.js library
    *
    * @param {string} - String to handleize
    * @memberOf Utilities
    * @returns {string} - Handliezed string
    */

		}, {
			key: 'handleize',
			value: function handleize(str) {
				return str.handleize();
			}

			/**
    * Curency formating function.
    *
    * @param {(number|string)} price - The price to format.
    * @param {object} options - The options for the currency formatter.
    * @param {boolean} [options.cents=false] - Wether or not the price is currently in cents.
    * @param {string} [options.locale=Shop locale or 'en-CA'] - Override the locale to format to.
    * @param {string} [options.currency=Shop currency or 'CAD'] - Override the currency to output.
    * @param {boolean} [options.no_zeros=false] - To output the price without decimal zeros.
    * @returns {(string|null)} The price formatted based on the locale and currency.
    * @memberof Utilities
    * @example
    * // Returns '$12.56'
    * theme.utils.toMoney(12.56)
    *
    * // Returns '12,56 $'
    * theme.utils.toMoney('12.56', { locale: 'fr-CA', currency: 'CAD' })
    *
    * // Returns '$12.56'
    * theme.utils.toMoney('1256', { cents: true })
    */

		}, {
			key: 'toMoney',
			value: function toMoney(price, options) {
				if (!price && price !== 0) {
					console.error('Utilities.toMoney: Invalid price passed.', price);
					return null;
				}

				var price = new Number(price);
				var options = options || {};
				var currency_options = {
					style: 'currency'

					// Assign defaults if no options are passed.
				};options.cents = options.cents || false;
				options.locale = options.locale || (theme.shop ? theme.shop.locale : null) || 'en-CA';
				currency_options.currency = options.currency || (theme.shop ? theme.shop.currency : null) || 'CAD';

				// Convert to dollars if the amount passed is in cents
				if (options.cents) {
					price = price / 100;
				}

				// Check if there are decimals and no zero option
				if (options.no_zeros && !price.toString().split('.')[1]) {
					currency_options.minimumSignificantDigits = 2;
				}

				return price.toLocaleString(options.locale, currency_options);
			}
		}, {
			key: 'removeProtocol',


			/**
    * Removes the URL protocol.
    *
    * @param {string} path - The URL to strip out the protocol from.
    * @returns {(string|null)} The URL without protocol.
    * @memberof Utilities
    */
			value: function removeProtocol(path) {
				if (!path) {
					console.error('Utilities.removeProtocol: Invalid path passed.', path);
					return null;
				}

				return path.replace(/http(s)?:/, '');
			}

			/**
    * Adds a Shopify size attribute to an image URL.
    *
    * @param {string} src - The image source URL.
    * @param {string} size - The size parameters to fetch, following Shopify's img_url guidelines.
    * @returns {(string|null)} The updated URL.
    * @memberof Utilities
    * @example
    * theme.utils.getSizedImageUrl('cdn.shopify.com/some-image.jpg', '500x300_crop_center');
    */

		}, {
			key: 'getSizedImageUrl',
			value: function getSizedImageUrl(src, size) {
				if (!size) {
					console.error('Utilities.getSizedImageUrl: Invalid size passed.', size);
					return src;
				}

				if (size === 'master') {
					return this.removeProtocol(src);
				}

				var match = src.match(/\.(jpg|jpeg|gif|png|bmp|bitmap|tiff|tif)(\?v=\d+)?$/i);

				if (match) {
					var prefix = src.split(match[0]);
					var suffix = match[0];

					return this.removeProtocol(prefix[0] + '_' + size + suffix);
				} else {
					console.error('Utilities.getSizedImageUrl: Invalid image URL passed.', src);
					return null;
				}
			}

			/**
    * Created an object from a parameter string.
    *
    * @param {string} object_string - The string to parse to an object.
    * @returns {object} The object created from the string.
    * @memberof Utilities
    * @example
    * // If called on a form that takes a name and email, could return { name: "Joe", email: "joe@diffagency.com" }
    * theme.utils.toObject($form.serialize());
    */

		}, {
			key: 'toObject',
			value: function toObject(object_string) {
				var parameters = {};
				var elements;

				if (!object_string) {
					return {};
				}

				// Decode the query string to get original characters
				object_string = decodeURIComponent(object_string);

				// Split into each element
				elements = object_string.split('&');

				elements.forEach(function (element) {
					var element = element.split('=');
					parameters[element[0]] = element[1] || null;
				});

				return parameters;
			}

			/**
    * Extracts the URL parameters into an object.
    *
    * @param {string} [url=window.location.href] - The URL to parse.
    * @returns {object} The query parameters object.
    * @memberof Utilities
    * @example
    * // Returns { name: "Joe", email: "joe@diffagency.com" }
    * theme.utils.getURLParams('https://example.com/?name%3DJoe%26email%3Djoe%40diffagency.com');
    */

		}, {
			key: 'getURLParams',
			value: function getURLParams(url) {
				var url = url || window.location.href;
				// Get the string after the '?' from the URL
				var query_string = url.split(/\?([^\#]+)/)[1];

				if (!query_string) {
					return {};
				}

				return this.toObject(query_string);
			}

			/**
    * Sets the URL query parameters.
    *
    * @memberof Utilities
    *
    */

		}, {
			key: 'setURLParams',
			value: function setURLParams(params, options) {
				if (!params) {
					return false;
				}

				var options = options || {};
				options.overwrite = options.overwrite || true;

				var current_params = this.getURLParams() || {};

				var param_keys = Object.keys(params);
				for (var i = 0; i < param_keys.length; i++) {
					var param_key = param_keys[i];
					var param_value = params[param_key];
					current_params[param_key] = !options.overwrite ? current_params[param_key] || param_value : param_value;
				}

				var new_param_keys = Object.keys(current_params);
				var query_array = [];
				for (var i = 0; i < new_param_keys.length; i++) {
					var param_key = new_param_keys[i];
					var param_value = current_params[param_key];
					query_array.push(encodeURIComponent(param_key) + '=' + encodeURIComponent(param_value));
				}

				var query_string = window.location.pathname + '?' + query_array.join('&');

				if (options.push_state) {
					window.history.pushState({}, null, query_string);
				} else {
					window.history.replaceState({}, null, query_string);
				}
			}

			/**
    * Clears the URL query parameters.
    *
    * @memberof Utilities
    *
    */

		}, {
			key: 'clearURLParams',
			value: function clearURLParams(params, options) {
				var options = options || {};

				if (options.push_state) {
					window.history.pushState({}, null, window.location.pathname);
				} else {
					window.history.replaceState({}, null, window.location.pathname);
				}

				if (params && Object.keys(params).length) {
					// If state was pushed to clear, don't push an extra state
					options.push_state = false;
					this.setURLParams(params, options);
				}
			}

			/**
    * Generates a unique number.
    *
    * @param {number} [length=6] - The length of the unique number
    * @returns Unique number.
    * @memberof Utilities
    * @example
    * // Could generate 66145
    * theme.utils.uniqueNumber(5);
    */

		}, {
			key: 'uniqueNumber',
			value: function uniqueNumber(length) {
				var length = length || 6;
				var id = Math.floor(Math.random() * Math.pow(10, length));

				while (this._rendered_numbers.indexOf(id) !== -1) {
					id = Math.floor(Math.random() * Math.pow(10, length));
				}

				// Keep track of the generated number so that it is never generated again.
				this._rendered_numbers.push(id);

				return id;
			}

			/**
    * Creates a copy of the passed object.
    *
    * @param {object} obj - The object to clone.
    * @memberof Utilities
    * @returns Copy of the object passed.
    */

		}, {
			key: 'clone',
			value: function clone(obj) {
				if (null == obj || "object" != (typeof obj === 'undefined' ? 'undefined' : _typeof(obj))) return obj;
				var copy = obj.constructor();
				for (var attr in obj) {
					if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
				}
				return copy;
			}

			// Check if element exists

		}, {
			key: 'exists',
			value: function exists(element) {
				if (!element) {
					return false;
				} else if (element instanceof jQuery) {
					return element.length != 0;
				} else if (typeof element == 'string') {
					if (element.charAt(0) != '.') {
						element = '.' + element;
					}
					return $(element).length != 0;
				}
				return false;
			}

			/**
    * Formats a phone number
    *
    * @param {(string|number)} number - The phone number to format.
    * @returns Formatted phone number.
    * @memberof Utilities
    * @example
    * // Returns +1 (888) 888-8888
    * theme.utils.formatPhone(18888888888);
    */

		}, {
			key: 'formatPhone',
			value: function formatPhone(number) {
				if (!number) {
					return false;
				}

				var number_split = void 0;

				// Extract only numbers from strings
				number = ('' + number).match(/\d+/g).join('');

				if (number.length == 10) {
					number_split = number.match(/^(\d{3})(\d{3})(\d{4})$/);
					return '(' + number_split[1] + ') ' + number_split[2] + '-' + number_split[3];
				} else if (number.length == 11) {
					number_split = number.match(/^(\d{1})(\d{3})(\d{3})(\d{4})$/);
					return '+' + number_split[1] + ' (' + number_split[2] + ') ' + number_split[3] + '-' + number_split[4];
				} else {
					number_split = number.match(/^(\d{3})(\d{4})$/);
					return number_split[1] + '-' + number_split[2];
				}
			}
		}]);

		return Utilities;
	}();

	// Global export


	theme.utils = new Utilities();
})(window.theme = window.theme || {});
/**
 * CART LIBRARY
 *
 * @description Handles the Shopify cart interactions.
 * @namespace cart
 */

(function (theme, $) {

	/**
  * Class representing the cart.
  */
	var Cart = function () {

		/**
   * Creates an instance of Cart.
   *
   * @param {object} [cart] - A cart object to use. Passing this argument will avoid an AJAX call to the Shopify API.
   * @constructs Cart
   * @memberof Cart
   */
		function Cart(cart) {
			_classCallCheck(this, Cart);

			this.content = cart || {};
			this._queue = $.when();

			// If no cart is passed, fetch it.
			if (!cart) {
				this.fetch();
			}
		}

		// ------------------------------
		//  Getters and Setters
		// ------------------------------

		/**
   * The cart object.<br><br>
   * @example
   * // Get the cart object
   * theme.cart.content
   *
   * @type {object}
   * @fires cart_set
   * @memberof Cart
   */


		_createClass(Cart, [{
			key: 'fetch',


			// ------------------------------
			//  Methods
			// ------------------------------

			/**
    * Queries the Shopify API to refresh the cart.<br>
    * Calling this function will update the cart object.
    *
    * @fires cart_fetch
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * theme.cart.fetch();
    */
			value: function fetch() {
				var _this = this;

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart.js',
						type: 'GET',
						dataType: 'json'
					}).done(function (cart) {
						_this.content = cart;

						/**
       * The cart has been fetched.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_fetch
       * @property {object} cart - The cart object.
       * @memberof Cart
       * @example
       * $(document).on('cart_fetch', function(event, cart) {});
       */
						$(document).trigger('cart_fetch', _this.content);
					}).fail(function (resp) {
						console.error('Cart.fetch: Failed getting the cart.', resp);
					});
				});

				return this._queue;
			}

			/**
    * Adds an item to cart.
    *
    * @param {(object|number)} item - The item id or item object to add.
    * @param {number} item.id - The id of the variant to add.
    * @param {number} [item.quantity=1] - Quantity to add, defaults to 1.
    * @fires cart_add
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Adds 1 of item 1234567 to the cart.
    * theme.cart.add(1234567);
    */

		}, {
			key: 'add',
			value: function add(item) {
				var _this2 = this;

				if (!item) {
					console.warn('Cart.add: No item was passed.');
					return $.when();
				}

				// Set up the object if only an id is passed.
				if ((typeof item === 'undefined' ? 'undefined' : _typeof(item)) != 'object') {
					item = {
						id: item
					};
				}

				// Default the quantity to 1 if none is passed.
				item.quantity = item.quantity || 1;

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart/add.js',
						data: item,
						type: 'POST',
						dataType: 'json'
					}).done(function (item) {
						// Refresh the cart
						_this2.fetch();

						/**
       * An item has been added to cart.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_add
       * @property {object} item - The item added to cart.
       * @memberof Cart
       * @example
       * $(document).on('cart_add', function(event, item) {});
       */
						$(document).trigger('cart_add', item);
					}).fail(function (resp) {
						console.error('Cart.add: Failed adding to the cart.', item, resp);
					});
				});

				return this._queue;
			}

			/**
    * Updates an item in the cart.
    *
    * @param {(object|object[]|number|number[])} items - The item id, id array, item object or object array to update.
    * @param {number} items.id - The id of the variant to update.
    * @param {number} [items.quantity=1] - Quantity to add, defaults to 1.
    * @fires cart_update
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Updated item 1234567's quantity to 5
    * theme.cart.update({ id: 1234567, quantity: 5 });
    *
    * // Updated item 1234567's quantity to 5 and item 7654321's quantity to 1
    * theme.cart.update([{ id: 1234567, quantity: 5 }, 7654321]);
    */

		}, {
			key: 'update',
			value: function update(items) {
				var _this3 = this;

				if (!items) {
					console.warn('Cart.update: No item was passed.');
					return $.when();
				}

				var data = {};

				/**
     * Internal function to convert items to the proper format for Shopify's update API call.
     *
     * @param {object} data - The data object to add the key/value pair to.
     * @param {(object|number)} item - The item id or item object to format.
     * @private
     */
				var _addUpdateItem = function _addUpdateItem(item) {
					// Set up the object if only an id is passed.
					if ((typeof item === 'undefined' ? 'undefined' : _typeof(item)) === 'object') {
						if (!item.id) {
							console.warn('Cart.update: No id was passed with the product object.');
							return $.when();
						}
						data[item.id] = item.quantity || item.quantity === 0 ? item.quantity : 1;
					} else {
						data[item] = 1;
					}
				};

				if (Array.isArray(items)) {
					items.forEach(function (item) {
						_addUpdateItem(item);
					});
				} else {
					_addUpdateItem(items);
				}

				// If data is empty, return empty promise
				if (!Object.keys(data).length) {
					return $.when();
				}

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart/update.js',
						data: { updates: data },
						type: 'POST',
						dataType: 'json'
					}).done(function (cart) {
						// Refresh the cart
						_this3.content = cart;

						/**
       * An item in the cart has been updated.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_update
       * @property {object} cart - The cart object.
       * @property {object} item - The item changed.
       * @memberof Cart
       * @example
       * $(document).on('cart_update', function(event, cart, item) {});
       */
						$(document).trigger('cart_update', [cart, items]);
					}).fail(function (resp) {
						console.error('Cart.update: Failed updating a cart item.', resp);
					});
				});

				return this._queue;
			}

			/**
    * Change an item in the cart.
    *
    * @param {(object|number)} item - The item id or item object to update.
    * @param {number} item.id - The id of the variant to update.
    * @param {number} [item.quantity=1] - Quantity to add, defaults to 1.
    * @fires cart_change
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Changes item 1234567's quantity to 2
    * theme.cart.change({ id: 1234567, quantity: 2 });
    */

		}, {
			key: 'change',
			value: function change(item) {
				var _this4 = this;

				if (!item) {
					console.warn('Cart.change: No item was passed.');
					return $.when();
				}

				// Set up the object if only an id is passed.
				if ((typeof item === 'undefined' ? 'undefined' : _typeof(item)) != 'object') {
					item = {
						id: item,
						quantity: 1
					};
				}

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart/change.js',
						data: item,
						type: 'POST',
						dataType: 'json'
					}).done(function (cart) {
						// Refresh the cart
						_this4.content = cart;

						/**
       * An item in the cart's quantity has been changed.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_change
       * @property {object} cart - The cart object.
       * @property {object} item - The item changed.
       * @memberof Cart
       * @example
       * $(document).on('cart_change', function(event, cart, item) {});
       */
						$(document).trigger('cart_change', [cart, item]);
					}).fail(function (resp) {
						console.error('Cart.change: Failed changing a cart quantity.', resp);
					});
				});

				return this._queue;
			}

			/**
    * Updates an item in the cart.
    *
    * @param {(object|object[]|number|number[])} item - The item id, id array, item object or object array to remove.
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Removes item 1234567 from the cart
    * theme.cart.remove(1234567);
    */

		}, {
			key: 'remove',
			value: function remove(items) {
				if (!items) {
					console.warn('Cart.remove: No item was passed.');
					return $.when();
				}

				// Create an array of items with quantity 0 and feed to the update function.
				var remove_items = [];

				if (Array.isArray(items)) {
					items.forEach(function (item) {
						remove_items.push({ id: (typeof item === 'undefined' ? 'undefined' : _typeof(item)) === 'object' ? item.id : item, quantity: 0 });
					});
				} else {
					remove_items.push({ id: (typeof items === 'undefined' ? 'undefined' : _typeof(items)) === 'object' ? items.id : items, quantity: 0 });
				}

				return this.update(remove_items);
			}

			/**
    * Empty the cart.
    *
    * @fires cart_clear
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * theme.cart.clear();
    */

		}, {
			key: 'clear',
			value: function clear() {
				var _this5 = this;

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart/clear.js',
						type: 'POST',
						dataType: 'json'
					}).done(function (cart) {
						// Refresh the cart
						_this5.content = cart;

						/**
       * The cart has been cleared.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_clear
       * @property {object} cart - The cart object.
       * @memberof Cart
       * @example
       * $(document).on('cart_clear', function(event, cart) {});
       */
						$(document).trigger('cart_clear', cart);
					}).fail(function (resp) {
						console.error('Cart.clear: Failed clearing the cart.', resp);
					});
				});

				return this._queue;
			}

			/**
    * Updates an attribute in the cart.
    *
    * @param {object} attributes - The attribute(s) to update.
    * @param {object} options - The options to pass
    * @param {boolean} [options.no_overwrite=false] - Option to skip setting attributes if they are already set.
    * @fires cart_attributeUpdate
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Update the language attribute to 'fr' and currency to CAD
    * theme.cart.updateAttributes({ langauge: 'fr', currency: 'CAD' });
    *
    * // Update the language attribute to 'fr' but don't overwrite if already set
    * theme.cart.updateAttributes({ langauge: 'fr' }, { no_overwrite: true });
    */

		}, {
			key: 'updateAttributes',
			value: function updateAttributes(attributes, options) {
				var _this6 = this;

				if (!attributes) {
					console.warn('Cart.updateAttribute: No attributes were passed.');
					return $.when();
				}

				var data = {};
				options = options || {};

				// If we don't overwrite, only add attributes that are not set in cart
				if (options.no_overwrite) {
					var _iteratorNormalCompletion = true;
					var _didIteratorError = false;
					var _iteratorError = undefined;

					try {
						for (var _iterator = Object.keys(attributes)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
							var key = _step.value;

							if (!this.content.attributes[key]) {
								data[key] = attributes[key];
							}
						}
					} catch (err) {
						_didIteratorError = true;
						_iteratorError = err;
					} finally {
						try {
							if (!_iteratorNormalCompletion && _iterator.return) {
								_iterator.return();
							}
						} finally {
							if (_didIteratorError) {
								throw _iteratorError;
							}
						}
					}
				} else {
					data = attributes;
				}

				// If data is empty, return empty promise
				if (!Object.keys(data).length) {
					return $.when();
				}

				// Patch for updating cart note
				data = { attributes: data };

				if ('note' in data.attributes) {
					data.note = data.attributes.note;
				}

				this._queue = this._queue.then(function () {
					return $.ajax({
						url: '/cart/update.js',
						data: data,
						type: 'POST',
						dataType: 'json'
					}).done(function (cart) {
						// Refresh the cart
						_this6.content = cart;

						/**
       * An item in the cart has been updated.
       * The event is attached to the document element.<br><br>
       *
       * @event cart_attributeUpdate
       * @property {object} cart - The cart object.
       * @property {object} attributes - The attributes changed.
       * @memberof Cart
       * @example
       * $(document).on('cart_attributeUpdate', function(event, cart, attributes) {});
       */
						$(document).trigger('cart_update', [cart, data]);
					}).fail(function (resp) {
						console.error('Cart.attributeUpdate: Failed updating a cart attribute.', resp);
					});
				});

				return this._queue;
			}

			/**
    * Clears all or specific attributes in the cart.
    *
    * @param {(string|string[])} [attributes] - The attribute(s) to clear. If none are passed, all will be cleared.
    * @returns {Promise} The AJAX call to Shopify's cart API.
    * @memberof Cart
    * @example
    * // Clears all cart attributes
    * theme.cart.clearAttributes();
    *
    * // Only clears the language attribute
    * theme.cart.updateAttributes('language');
    *
    * // Clears the language and currency attributes
    * theme.cart.updateAttributes(['language', 'currency']);
    */

		}, {
			key: 'clearAttributes',
			value: function clearAttributes(attributes) {
				var cleared_attributes = {};

				// If no attributes are passed, use all cart attributes to clear
				var attribute_keys = attributes !== undefined ? [].concat(attributes || []) : Object.keys(theme.cart.content.attributes);

				var _iteratorNormalCompletion2 = true;
				var _didIteratorError2 = false;
				var _iteratorError2 = undefined;

				try {
					for (var _iterator2 = attribute_keys[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
						var key = _step2.value;

						cleared_attributes[key] = '';
					}
				} catch (err) {
					_didIteratorError2 = true;
					_iteratorError2 = err;
				} finally {
					try {
						if (!_iteratorNormalCompletion2 && _iterator2.return) {
							_iterator2.return();
						}
					} finally {
						if (_didIteratorError2) {
							throw _iteratorError2;
						}
					}
				}

				return this.updateAttributes(cleared_attributes);
			}
		}, {
			key: 'content',
			get: function get() {
				return this._object;
			},
			set: function set(cart) {
				// The Cart class uses a private variable to keep track of the cart content.
				this._object = cart || this._object;

				/**
     * The cart has been updated.
     * The event is attached to the document element.<br><br>
     *
     * @event cart_set
     * @property {object} cart - The cart object.
     * @memberof Cart
     * @example
     * $(document).on('cart_set', function(event, cart) {});
     */
				$(document).trigger('cart_set', this.content);
			}
		}]);

		return Cart;
	}();

	// Global export


	theme.cart = new Cart(theme.cart || null);
})(window.theme = window.theme || {}, jQuery);
/**
 * MODAL LIBRARY
 *
 * @description Handles the display of modal throughout the site
 * @namespace modal
 * @comments Doesn't support:
 * 	- href modal
 * 	- images
 * 	- multiple Modals at once
 */

(function (theme, $) {
	/**
  * Default settings
  * @private
  * @const
  * @type {Object}
  */
	var DEFAULTS = $.extend({
		// closeOnConfirm: true,
		// closeOnCancel: true,
		// closeOnEscape: true,
		alert: true,
		closeOnEscape: true,
		closeOnOverlayClick: true,
		overlay: $('<div>'),
		hideOverlayOnClose: true
	}, theme.MODAL_DEFAULTS);

	/**
  * States of the modal
  * @private
  * @const
  * @enum {String}
  * @comments: Removed the in-between states as they are currently unsupported.
  */
	var STATES = Object.freeze({
		// CLOSING: 'closing',
		CLOSED: 'closed',
		// OPENING: 'opening',
		OPENED: 'opened'
	});

	/**
  * Class representing modals.
  */

	var Modal = function () {
		/**
   * Creates an instance of Modal.
   *
   * @param {jQuery} [modal] - A jQuery DOM element containing content of the modal.
   * @param {object} [options] - An object containing the default behavioural
   * @constructs Modal
   * @memberof Modal
   */
		function Modal($elem, options) {
			var _this7 = this;

			_classCallCheck(this, Modal);

			this.element = $elem;

			/*
    * The options have precedence:
    * 	1. options on the modal markup
    * 	2. opttions passed through Javascript function invocation
    * 	3. DEFAULT options, defined above ^
    */
			var modalOptions = $elem.data('modal-options');
			this.settings = $.extend({}, DEFAULTS, options, modalOptions);

			this.state = STATES.CLOSED;
			this.$overlay = this.settings.overlay;

			// Add state and modal marking
			this.element.addClass('modal-content is-' + this.state);

			// Create the overlay
			// Note: DEFAULT overlay needs to be appended to the body
			this.$overlay.addClass('modal-overlay').hide().append(this.element).off('click.ModalOverlay').on('click.ModalOverlay', function (e) {
				if (e.target == e.currentTarget) {
					if (_this7.settings.closeOnOverlayClick) {
						_this7.close();
					}
				}
			});

			// Add event listener for .js-close-modal
			this.element.on('click', '.js-close-modal', function (e) {
				e.preventDefault();
				_this7.close();
			});

			// Handle the ESC closing of the modal
			$(document).on('keydown.modal', function (e) {
				if (_this7.settings.closeOnEscape && _this7.state === STATES.OPENED && e.keyCode === 27) {
					_this7.close();
				}
			});
		}

		/**
   * Opens a modal window
   * @public
   */


		_createClass(Modal, [{
			key: 'open',
			value: function open() {
				if (this.state !== STATES.OPENED) {
					// this.state = STATES.OPENING;
					this.$overlay.removeClass('fade-out').show();
					this.element.removeClass('is-' + this.state).addClass('is-' + (this.state = STATES.OPENED)).trigger('modal_open').show();
					$('body').addClass('no-scroll');
				}
			}

			/**
    * Closes a modal window
    * @public
    */

		}, {
			key: 'close',
			value: function close() {
				if (this.state !== STATES.CLOSED) {
					// this.state = STATES.CLOSING;
					if (this.settings.hideOverlayOnClose) {
						this.$overlay.addClass('fade-out').on("animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd", function (e) {
							$(this).hide();
							$(this).off(e);
						});
					}

					this.element.removeClass('is-' + this.state).addClass('is-' + (this.state = STATES.CLOSED)).trigger('modal_close').on("animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd", function (e) {
						var $this = $(this);
						$this.hide();
						$this.off(e);
						$this.trigger('modal_closed');
					});
					$('body').removeClass('no-scroll');
				}
			}
		}]);

		return Modal;
	}();

	// Prevents multiple modal to be open at the same time; however there might be a queuing system


	var ModalEngine = function () {
		function ModalEngine() {
			var _this8 = this;

			_classCallCheck(this, ModalEngine);

			this.current;
			this.modals = [];
			this.$overlay = $('<div>').appendTo(document.body);

			this.modalOptions = {
				overlay: this.$overlay
			};

			// Hide the modals on page load
			$('.modal-content').hide();

			// Add event handle for all the open modal triggers
			$.each($('.js-open-modal'), function (i, elem) {
				_this8.addTrigger($(elem));
			});
		}

		_createClass(ModalEngine, [{
			key: 'showModal',
			value: function showModal(index) {
				if (this.current && this.current.state == STATES.OPENED) {
					this.current.close();
				}

				if (this.current = this.getModal(index)) {
					this.current.open();
				}
			}
		}, {
			key: 'hideModal',
			value: function hideModal() {
				// Wrapped in try catch in case the current modal isn't set
				try {
					this.current.close();
				} catch (e) {
					console.log('ModalEngine: this.current is not defined', e);
				}

				this.current = null;
			}

			/**
    * Create modal.
    *
    * @param {jQuery} element - The contents that constitute the modal
    * @returns {Modal}
    */

		}, {
			key: 'createModal',
			value: function createModal($content, options) {
				var modal = new Modal($content, options);
				return modal;
			}

			/**
    * Lazy loads the target modal.
    *
    * @param {string} key - The reference to the modal in the array of modals
    * @returns {Modal}
    */

		}, {
			key: 'getModal',
			value: function getModal(index) {
				if (!this.modals[index]) {
					var $content = $('[data-modal-index=' + index + ']');
					// If the target can't be found return, @TODO: Fail gracefully
					if (!$content.length) return false;

					this.modals[index] = this.createModal($content, this.modalOptions);
				}
				return this.modals[index];
			}

			/**
    * Adds the event handling for displaying a modal.
    *
    * @param {jQuery} element - The trigger that opens the modal
    */

		}, {
			key: 'addTrigger',
			value: function addTrigger($elem) {
				var _this9 = this;

				$elem.on('click', function (e) {
					e.preventDefault();
					var $trigger = $(e.currentTarget);
					var target_selector = $trigger.data('modal-target') || $trigger.attr('href');
					var $target = $(target_selector).first(); // In case people wanna be cute.

					if ($target.length) {
						var index = $target.data('modal-index');

						if (!index) {
							$target.attr('data-modal-index', index = parseInt(_this9.modals.length));
						}

						_this9.showModal(index);
					} else {
						return false;
					}
				});
			}
		}]);

		return ModalEngine;
	}();

	// Global export


	theme.modal = new ModalEngine();
})(window.theme = window.theme || {}, jQuery);
(function (theme, $) {
	var Fulfillment = function () {
		function Fulfillment(fulfillment_type) {
			_classCallCheck(this, Fulfillment);

			this.type;

			if (fulfillment_type) {
				this.update(fulfillment_type);
			}
		}

		_createClass(Fulfillment, [{
			key: 'update',
			value: function update(fulfillment_type) {
				var _this10 = this;

				var deferred = [];

				// Set attributes
				if (theme.cart.content.attributes.fulfillment_type !== fulfillment_type) {
					localStorage.setItem('fulfillment_change', true);

					var attributes = {
						fulfillment_type: fulfillment_type

						// Clear attributes based on which fulfillment type is used
					};attributes.availability_window_start = '';
					attributes.availability_window_end = '';
					attributes.availability_window_id = '';
					attributes.availability_window_expiration = '';
					attributes.local_reservation_id = '';
					attributes.estimated_delivery = '';

					deferred.push(theme.cart.updateAttributes(attributes));
				}

				// Set fulfillment type on all items
				theme.cart.content.items.forEach(function (item) {
					if (!item.properties || item.properties._fulfillment_type !== fulfillment_type) {
						var update_item = {
							id: item.key,
							quantity: item.quantity,
							properties: item.properties || {}
						};
						update_item.properties['_fulfillment_type'] = fulfillment_type;
						deferred.push(theme.cart.change(update_item));
					}
				});

				return $.when.apply($, deferred).done(function () {
					_this10._type = fulfillment_type;
				});
			}
		}]);

		return Fulfillment;
	}();

	var current_fulfillment = theme.cart && theme.cart.content && theme.cart.content.attributes ? theme.cart.content.attributes.fulfillment_type : false;

	theme.fulfillment = new Fulfillment(current_fulfillment);
})(window.theme = window.theme || {}, jQuery);
(function (theme, $) {

	var DEFAULTS = {
		gmaps_key: 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc',
		store_dist: 20 // in miles
	};

	var GeolocationEngine = function () {
		function GeolocationEngine() {
			_classCallCheck(this, GeolocationEngine);

			try {
				if (!theme.cart.content.attributes._user_location) {
					if (window.localStorage.user_location) {
						theme.cart.updateAttributes({ '_user_location': window.localStorage.user_location });
						this.user_location = window.localStorage.user_location;
						this.loadStore(window.localStorage.user_location);
					}
				} else {
					if (theme.cart.content.attributes.store) {
						var store = JSON.parse(theme.cart.content.attributes.store.replace(/=>/g, ':'));
						this.store = store;
					}
					this.user_location = theme.cart.content.attributes._user_location;
					window.localStorage.setItem('user_location', this.user_location);
				}
			} catch (e) {
				console.warn('GeolocationEngine: Missing user location.');
				return false;
			}

			// Elements to be updated by a change in the store
			this.elements = {
				store_locator: $('.js-store-locator'),
				store_locator_mobile: $('.js-store-locator-mobile')
			};
		}

		_createClass(GeolocationEngine, [{
			key: 'enableStore',
			value: function enableStore() {
				if (this.saved_html) {
					this.elements.store_locator.html(this.saved_html);
				}
			}
		}, {
			key: 'disableStore',
			value: function disableStore() {
				var _this11 = this;

				if (!this.saved_html) {
					this.saved_html = this.elements.store_locator.html();
				}

				var attr = {
					store: '',
					store_id: '',
					delivery_type: '',
					fulfillment_type: '',
					_user_location: this.user_location
				};

				this.elements.store_locator.html(window.theme.locales.footer.no_store);
				this.elements.store_locator_mobile.html(window.theme.locales.footer.no_store_mobile);

				return theme.cart.updateAttributes(attr).then(function (cart) {
					_this11.store = undefined;
				});
			}

			// Treat this function as a private function
			// foreach time the zip is searched becomes the user's location

		}, {
			key: 'locateServingStore',
			value: function locateServingStore(zip) {
				var _this12 = this;

				// Parse out the first digits in a compound zip code
				var zip_code = zip.split('-')[0];

				var params = {
					zip_code: zip_code, // For testing: local: 33166, ground: 33403
					distance: DEFAULTS.store_dist
				};

				return $.get('/apps/meat-me/locate_store', params).then(function (data) {
					var store = data.store;
					// Patch for deprecated store object schema
					store.address = store.address || store;
					return store;
				}, function (e) {
					$(document).trigger('geolocation_noStore', _this12.user_location); // ***
					throw e;
				}).always(function () {
					return _this12.user_location = zip;
				});
			}

			// Treat this function as a private function
			// Updates the store in the cart, takes update boolean to update elements on the page that need updating

		}, {
			key: 'setStore',
			value: function setStore(store, update) {
				var _this13 = this;

				var chain = $.when();

				// Format store hours
				if (store.hours) {
					store.hours_formatted = this.formatStoreHours(store.hours);
				}
				if (store.address.phone) {
					store.address.phone_formatted = theme.utils.formatPhone(store.address.phone);
				}

				// Update the cart with the store's information
				var attr = {
					store: JSON.stringify(store),
					delivery_type: store.delivery_type,
					store_id: store.id
				};

				if (theme.cart.content.attributes.fulfillment_type && theme.cart.content.attributes.fulfillment_type != 'in_store_pickup') {
					chain = chain.then(function () {
						return theme.fulfillment.update(store.delivery_type);
					});
				}

				return chain.then(function () {
					return theme.cart.updateAttributes(attr).fail(function (e) {
						return console.error('Couldn\'t update the store', e);
					}).then(function (cart) {
						// Store must be parsed
						if (typeof store == 'string') {
							store = JSON.parse(store);
						}

						if (theme.product_vs) {
							// Update variant selectors
							Object.keys(theme.product_vs).forEach(function (key) {
								theme.product_vs[key].forEach(function (vs) {
									vs.variant_selector.enableAtc();
								});
							});
						}

						_this13.store = store;
						$(document).trigger('geolocation_storeSet', _this13.store);

						// Update the elements relevant to the updated status
						if (update) {
							_this13.updateElements();
						}
					});
				});
			}
		}, {
			key: 'formatStoreHours',
			value: function formatStoreHours(hours) {
				if (!hours) {
					return [];
				}

				var DAYS_OF_THE_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
				var DIAS_DE_LA_SEMANA = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
				var unformatted_hours = {};
				var formatted_hours = [];
				var parseTime = function parseTime(time) {
					var unformatted_hour = parseInt(time.split(':')[0]);
					var hour = unformatted_hour != 12 ? unformatted_hour % 12 : unformatted_hour;
					var min = time.split(':')[1];
					min = min === '00' ? '' : ':' + min;
					var meridian = unformatted_hour % 24 < 12 ? 'AM' : 'PM';

					return '' + hour + min + meridian;
				};

				// Sunday pushed to the end of the array
				if (hours[0].day === 'Sunday') {
					hours.push(hours.shift());
				}

				$.each(hours, function (index, day_of_week) {
					if (!day_of_week.day) {
						return;
					}
					var open = day_of_week.start_time;
					var close = day_of_week.end_time;
					var day = day_of_week.day;
					var open_hour = parseTime(open);
					var close_hour = parseTime(close);
					var todays_hours = open_hour + ' - ' + close_hour;

					unformatted_hours[todays_hours] = unformatted_hours[todays_hours] || [];
					unformatted_hours[todays_hours].push(day);
				});

				$.each(unformatted_hours, function (hours, days) {
					var formatted_time = '';
					var days_combo = 0;
					var last_combo_day = void 0;

					$.each(DAYS_OF_THE_WEEK, function (index, day) {
						var formatted_day = DIAS_DE_LA_SEMANA[index].slice(0, 3);

						if (days.indexOf(day) > -1 && index + 1 != DAYS_OF_THE_WEEK.length) {
							if (days_combo > 0) {
								last_combo_day = formatted_day;
							} else {
								formatted_time += (formatted_time.length ? ', ' : '') + formatted_day;
							}

							++days_combo;
						} else {
							// Add the last day if Sunday
							if (index + 1 == DAYS_OF_THE_WEEK.length) {
								last_combo_day = formatted_day;
							}

							if (days_combo > 2) {
								formatted_time += ' - ' + last_combo_day;
							} else if (days_combo > 1) {
								formatted_time += ', ' + last_combo_day;
							}

							days_combo = 0;
						}
					});

					formatted_time += ': ' + hours;
					formatted_hours.push(formatted_time);
				});

				return formatted_hours;
			}
		}, {
			key: 'loadStore',
			value: function loadStore(zip) {
				var _this14 = this;

				theme.cart.updateAttributes({ '_user_location': zip });
				return new Promise(function (resolve, reject) {
					if (!_this14.store) {
						_this14.locateServingStore(zip).then(function (store) {
							return _this14.setStore(store, true);
						}).then(function (cart) {
							return resolve(_this14.store);
						}).catch(function (e) {
							return reject(e);
						});
					} else {
						resolve(_this14.store);
					}
				});
			}
		}, {
			key: 'updateElements',
			value: function updateElements() {
				$('.js-store-address').html(this.store.address.address1);
				$('.js-user-location').html(this.user_location);
			}
		}]);

		return GeolocationEngine;
	}();

	// Global export


	theme.geolocation = new GeolocationEngine();
})(window.theme = window.theme || {}, jQuery);

// ------------------------------
// PARTIALS
// ------------------------------
(function (theme, $) {
	if (theme && theme.template && (theme.template.name === 'checkout' || theme.template.suffix === 'delivery')) {
		var decodeJSON = function decodeJSON(html_string) {
			if (!html_string || html_string === '') {
				return '';
			}

			try {
				var text = JSON.parse($('<textarea />').html(html_string).text());
			} catch (e) {
				console.error('Could not decode JSON: ', html_string);
				var text = html_string;
			}

			return text;
		};

		// Reload if necessary
		if (theme.utils.getURLParams().submit) {
			$('body').addClass('loading');
			$('.step__footer__continue-btn').click();
		}

		// Decode the store attribute into an object
		var store = decodeJSON((theme.checkout ? theme.checkout.attributes.store : theme.cart.content.attributes.store) || {});
		store.id = theme.checkout ? theme.checkout.attributes.store_id : theme.cart.content.attributes.store_id;
		// Legacy support < 1.2.0 - START
		store.address = store.address || store;
		store.hours_formatted = theme.geolocation.formatStoreHours(store.hours);
		store.phone_formatted = store.phone_formatted || store.phone;
		// Legacy support < 1.2.0 - END

		window.store = store;

		var DAYS_OF_THE_WEEK = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
		var MONTHS_OF_THE_YEAR = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

		$(function () {
			// --------------------------------------------------
			// SHOPIFY MAPPINGS
			// --------------------------------------------------

			// declaration for discount mapping
			var discount;

			// --------------------------------------------------
			// SHOPIFY HELPER FUNCTIONS
			// --------------------------------------------------

			// determines current Shopify checkout step based on DOM content
			function currentStep() {
				if ($('.step[data-step=contact_information]').length) return 'contact_info';else if ($('.step[data-step=shipping_method]').length) return 'shipping_method';else if ($('.step[data-step=payment_method]').length) return 'billing_info';else if ($('html.page--processing').length) return 'processing_payment';else if ($('html.page--stock-problems').length) return 'stock_problems';else if ($('html.page--thank-you').length) return 'thank_you';
				return false;
			}

			// --------------------------------------------------
			// CHECKOUT STEP SPECIFIC LOGIC
			// --------------------------------------------------

			// Fills the shipping fields with the in store pick up info
			function verifyShippingFields() {
				var $address1 = $('#checkout_shipping_address_address1');
				var $address2 = $('#checkout_shipping_address_address2');
				var $city = $('#checkout_shipping_address_city');
				var $zip = $('#checkout_shipping_address_zip');
				var $phone = $('#checkout_shipping_address_phone');
				var $country = $('#checkout_shipping_address_country');
				var $state = $('#checkout_shipping_address_province');

				$address1.val(store.address.address1);
				$address2.val(store.address.address2);
				$city.val(store.address.city);
				$zip.val(store.address.zip_code);
				$country.val(store.address.country);
				if (!$country.val()) {
					$country.val($country.find('[data-code=' + store.address.country + ']').val());
				}
				$state.val(store.address.province);
				if (!$state.val()) {
					$state.val($state.find('[data-code=' + store.address.province + ']').val());
				}
			}

			function updateShipToStoreFields() {
				if (currentStep() === 'contact_info') {
					// Disable and hide the address selector for logged in accounts
					var $address_selector = $('#checkout_shipping_address_id');

					if ($address_selector.length > 0) {
						$address_selector.prop('disabled', true);
						$address_selector.closest('.field__input-wrapper').hide();
					}

					// Check to make sure that the address fields are filled, and fill them
					verifyShippingFields();

					// When shipping to a store, we need to grab existing form elements and generate hidden fields to store address field information
					// Then we can disable the existing forms and rename id's and names to avoid conflicts
					var $addressFields = $('#checkout_shipping_address_address1, #checkout_shipping_address_address2, #checkout_shipping_address_city, #checkout_shipping_address_zip');
					var $dropdownFields = $('#checkout_shipping_address_country, #checkout_shipping_address_province');

					// Clone input fields, erase their id's, and set them to hidden input types
					var $newFields = $addressFields.clone().attr('id', '').attr('type', 'hidden');

					// For each dropdown, create a new hidden element with the same name and value
					$dropdownFields.each(function () {
						var $dropdown = $(this);
						$newFields.append($('<input></input>').attr('type', 'hidden').attr('name', $dropdown.attr('name')).val($dropdown.val()));
					});

					// Disable the original form elements and change their name attribute
					$($addressFields.add($dropdownFields)).prop('readonly', true).each(function () {
						var $element = $(this);
						if ($element.attr('name').indexOf('disabled_') != 0) {
							$element.attr('name', 'disabled_' + $element.attr('name'));
						}
					});

					// Add the hidden form elements to the checkout form
					$('[data-customer-information-form]').append($newFields);

					// Hide the address fields when picking up in store
					$('[data-address-field]').not('[data-address-field="first_name"], [data-address-field="last_name"], [data-address-field="phone"]').add('[data-shipping-address] .section__header').hide();
				}

				// Update text to reflect pick up
				$('.review-block__label').each(function () {
					var $this = $(this);

					if ($this.text().handleize() == 'ship-to') {
						$this.text('Pick up at');
					}
				});
			}

			function updateBillingAddress() {
				var $billing_toggle = $('#checkout_different_billing_address_true');

				// Set the billing address to different on the billing page
				if (currentStep() === 'billing_info' && $billing_toggle.length > 0 && !$billing_toggle.prop('checked')) {
					var billingToggle = new Event('change', { bubbles: true });
					$billing_toggle.prop('checked', true)[0].dispatchEvent(billingToggle);
				}

				// Remove the same billing address if shipping to in store
				$('[data-same-billing-address]').remove();
				$('[data-different-billing-address]').addClass('radio-wrapper--only');
			}

			function updateBreadcrumbs() {
				$('.breadcrumb__item').removeClass('breadcrumb__item--current');
				var child = 2;
				switch (currentStep()) {
					case 'contact_info':
						child = 3;
						break;
					case 'shipping_method':
						child = 4;
						break;
					case 'billing_info':
						child = 5;
						break;
				}
				$('.breadcrumb__item:nth-child(' + child + ')').addClass('breadcrumb__item--current').nextAll('.breadcrumb__item').each(function () {
					var $this = $(this).find('.breadcrumb__text');
					var text = $this.html();
					$this.replaceWith('<span class="breadcrumb__text">' + text + '</span>');
				});
			}

			function checkExpiration() {
				if (theme.template.name == 'checkout' && currentStep() == 'billing_info') {
					var now = new Date().getTime();
					var start_time = parseInt(theme.checkout.attributes.availability_window_start) * 1000;
					// Number of buffer hours for picking
					var offset = 1 * (60 * 60 * 1000);

					if (now + offset >= start_time) {
						errorModal();
						return false;
					}
				}
			}

			// Makes a local reservation request when the payment form is submitted
			function makeLocalRequest() {
				if (currentStep() == 'billing_info' && theme.checkout.attributes.fulfillment_type == 'local') {
					$('.step__footer__continue-btn').off('click.reservation').one('click.reservation', function (e) {
						e.preventDefault();

						var $button = $(e.target);

						$button.addClass('btn--loading');

						$.post('/apps/meat-me/ivoy_reservation_request', {
							store_id: theme.checkout.attributes.store_id,
							shopify_checkout_token: window.location.pathname.split('/checkouts/')[1],
							delivery_window: {
								id: theme.checkout.attributes.availability_window_id,
								start_time: theme.checkout.attributes.availability_window_start,
								end_time: theme.checkout.attributes.availability_window_end,
								expiration_time: theme.checkout.attributes.availability_window_expiration
							},
							customer: {
								first_name: theme.checkout.shipping_address.first_name,
								last_name: theme.checkout.shipping_address.last_name,
								phone: theme.checkout.shipping_address.phone,
								address_line_1: theme.checkout.shipping_address.address1,
								address_line_2: theme.checkout.shipping_address.address2,
								address_city: theme.checkout.shipping_address.city,
								address_state: theme.checkout.shipping_address.province,
								address_zipcode: theme.checkout.shipping_address.zip
							},
							packages: JSON.stringify(theme.checkout.line_items.map(function (item) {
								return {
									product_title: item.title,
									price: (item.price / 100).toFixed(2).toString()
								};
							}))
						}).done(function (resp) {
							sessionStorage.setItem('local_request', resp.delivery_id);
							// Submit the form
							$button.off('click.reservation').click();
						}).fail(function () {
							errorModal();
						});
					});
				}
			}

			function errorModal() {
				theme.modal.getModal('expiry-window').open();
			}

			function pickupDisplay() {
				if (store.address) {
					$('.js-store-address1').html(store.address.address1);
					if (store.address.address2) {
						$('.js-store-address2').html(store.address.address2);
					} else {
						$('.js-store-address2').next('br').addBack().remove();;
					}
					$('.js-store-city').html(store.address.city);
					$('.js-store-province').html(store.address.province);
					$('.js-store-country').html(store.address.country);
					$('.js-store-zip').html(store.address.zip_code);
					$('.js-store-number').html(store.address.phone_formatted);

					if (store.hours_formatted) {
						$.each(store.hours_formatted, function (index, hours) {
							$('.js-store-hours').append('<p>' + hours + '</p>');
						});
					}

					// Display the store information
					$('.store-information').removeClass('loading');
				}

				$('.to-move').each(function () {
					var $this = $(this);
					var parent = $this.attr('data-parent');
					var $target = parent ? $($this.attr('data-target')) : $($this.attr('data-target')).parent();
					var order = $this.attr('data-ordering');

					if ($target.length) {
						if (order === 'before') {
							$this.children().first().insertBefore($target);
						} else if (order === 'after') {
							$this.children().first().insertAfter($target);
						}
					}
				});
			}

			function validateContactForm() {
				if (validatePhone()) {
					validateZip();
				}
			}

			function validatePhone() {
				var $phone = $('#checkout_shipping_address_phone');
				var phoneNumber = $('#checkout_shipping_address_phone').val();
				var isValidPhone = !phoneNumber.match(/[^0-9()\s\-\+]/g); //
				var sanitizedPhoneNumber = phoneNumber.replace(/[^0-9]/g, '');

				if (!isValidPhone || sanitizedPhoneNumber.length < 10) {
					var $field = $phone.closest('.field');
					var $error = $('#error-for-phone');

					$field.addClass('field--error');
					$error.length == 0 ? $field.find('.field__input-wrapper').append('<p class="field__message field__message--error" id="error-for-phone">Enter a valid phone number (minimum 10 digits)</p>').show() : $error.show();
					return false;
				}
				return true;
			}

			function validateZip() {
				var zip = $('#checkout_shipping_address_zip').val();

				if (zip) {
					var $submit = $('.step__footer__continue-btn');
					var $form = $submit.closest('form');

					$submit.addClass('btn--loading');

					theme.geolocation.locateServingStore(zip).fail(function () {
						$submit.removeClass('btn--loading');
						theme.modal.getModal('no-shipping').open();
					}).done(function (store) {
						var chain = $.when();
						theme.geolocation.user_location = zip;
						chain = chain.then(function () {
							return theme.cart.updateAttributes({ _user_location: zip });
						});

						var delivery_type = store.delivery_type;

						chain = chain.then(function () {
							return theme.geolocation.setStore(store, false);
						});

						if (delivery_type !== theme.checkout.attributes.fulfillment_type || store.id != theme.cart.content.attributes.store_id) {
							var new_address = {
								email: encodeURIComponent($('#checkout_email_or_phone').val()),
								marketing: encodeURIComponent($('#checkout_buyer_accepts_marketing').is('checked') ? 1 : 0),
								first_name: encodeURIComponent($('#checkout_shipping_address_first_name').val()),
								last_name: encodeURIComponent($('#checkout_shipping_address_last_name').val()),
								address1: encodeURIComponent($('#checkout_shipping_address_address1').val()),
								address2: encodeURIComponent($('#checkout_shipping_address_address2').val()),
								city: encodeURIComponent($('#checkout_shipping_address_city').val()),
								country: encodeURIComponent($('#checkout_shipping_address_country').val()),
								state: encodeURIComponent($('#checkout_shipping_address_province').val()),
								zip: encodeURIComponent($('#checkout_shipping_address_zip').val()),
								phone: encodeURIComponent($('#checkout_shipping_address_phone').val())
							};

							return chain.then(function () {
								window.location.href = '/checkout?submit=true\n\t\t\t\t\t\t\t\t\t\t&checkout[email_or_phone]=' + new_address.email + '\n\t\t\t\t\t\t\t\t\t\t&checkout[buyer_accepts_marketing]=' + new_address.marketing + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][first_name]=' + new_address.first_name + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][last_name]=' + new_address.last_name + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][address1]=' + new_address.address1 + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][address2]=' + new_address.address2 + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][city]=' + new_address.city + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][country]=' + new_address.country + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][province]=' + new_address.state + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][zip]=' + new_address.zip + '\n\t\t\t\t\t\t\t\t\t\t&checkout[shipping_address][phone]=' + new_address.phone;
							});
						} else {
							$form.submit();
						}
					});
				}
			}

			function updateItems() {
				var $items = $('#checkout-items .checkout-items').html();

				if ($items.length) {
					$('.js-order-summary [data-order-summary-section="line-items"]').empty().html($items);
				}

				// Add price notice
				$('.total-line-table__footer').append('<tr><td colspan="4"><p class="price-notice">' + theme.locales.checkout.price_notice + '</p></td></tr>');

				// Update totals
				var total = $('#cart-total').data('total');

				if (total) {
					var shipping = $('[data-checkout-total-shipping-target]').data('checkout-total-shipping-target') || 0;
					var taxes = $('[data-checkout-total-taxes-target]').data('checkout-total-taxes-target') || 0;
					var discounts = $('[data-checkout-discount-amount-target]').data('checkout-discount-amount-target') || 0;

					// Update the subtotal
					$('[data-checkout-subtotal-price-target]').html(theme.utils.toMoney(total, { cents: true }));

					// Update the total
					$('[data-checkout-payment-due-target]').html(theme.utils.toMoney(total + shipping + taxes - discounts, { cents: true }));
				}

				$('.js-order-summary').fadeIn();
			}

			// Functions to re-execute after Shopify's page updates
			function updatePage() {
				$('body').addClass('body--' + (Shopify.Checkout.step || (!!Shopify.Checkout.OrderStatus ? 'thank_you' : '')));
				if (theme.checkout.attributes.fulfillment_type == 'in_store_pickup') {
					updateShipToStoreFields();
					updateBillingAddress();
				} else {
					$('form[data-shipping-method-form="true"] .review-block__link').fadeIn();
				}

				checkExpiration();
				updateBreadcrumbs();
				updateItems();
				makeLocalRequest();
				initScrollMore();
			}

			// Verify that the current attributes match the expected attributes
			function verifyAttributes() {
				if (theme.template.name == 'checkout') {
					var attributesPresent = theme.checkout.attributes.fulfillment_type && theme.checkout.attributes.store_id;

					if (theme.checkout.attributes.fulfillment_type == 'ground') {
						attributesPresent = attributesPresent && theme.checkout.attributes.estimated_delivery;
					}

					if (theme.checkout.attributes.fulfillment_type === 'local') {
						attributesPresent = attributesPresent && theme.checkout.attributes.availability_window_id && theme.checkout.attributes.availability_window_expiration;
					}

					// In the case where an attribute is missing, send back to delivery window
					if (!attributesPresent || !theme.template.name == 'ground') {
						window.location.href = '/pages/checkout?ship=' + (theme.checkout.attributes.fulfillment_type || 'in_store_pickup');
					}
				}
			}

			// Order toggle for mobile
			if (theme.template.suffix == 'delivery') {
				$(document).on('click', '[data-drawer-toggle]', function () {
					var $this = $(this);
					var selector = $this.data('drawer-toggle');

					if (selector) {
						var $toggle = $(selector);
						toggle($this, $toggle);
					}
				});
			}

			// Function ripped from Shopify's checkout scripts
			function toggle(e, t) {
				var o, r, s;
				return t.wrapInner("<div />"), r = t.height(), s = t.find("> div").height(), o = 0 === r ? s : 0, t.css("height", r), t.find("> div").contents().unwrap(), setTimeout(function () {
					return function () {
						return e.toggleClass("order-summary-toggle--show order-summary-toggle--hide"), t.toggleClass("order-summary--is-expanded order-summary--is-collapsed"), t.addClass("order-summary--transition"), t.css("height", o);
					};
				}(), 0), t.one("webkitTransitionEnd oTransitionEnd otransitionend transitionend msTransitionEnd", function () {
					return function (e) {
						if (t.is(e.target)) return t.removeClass("order-summary--transition"), t.removeAttr("style");
					};
				}());
			}

			if (theme.checkout && Behaviour) {
				var _old_Behaviour_prototype_updatePage = Behaviour.prototype.updatePage;
				Behaviour.prototype.updatePage = function () {
					_old_Behaviour_prototype_updatePage.apply(this, arguments);
					updatePage();
				};

				initialize();
			} else {
				// Only initialize scripts for the delivery page
				updateBreadcrumbs();
				bindCartBodyScroll();
			}

			// Estimate delivery date
			function estimateDelivery() {
				var fulfillmentInfo = void 0;

				if (theme.checkout.attributes.fulfillment_type === "ground") {
					var estimatedDelivery = new Date(parseInt(theme.checkout.attributes.estimated_delivery) * 1000);
					fulfillmentInfo = {
						type: "local",
						date: DAYS_OF_THE_WEEK[estimatedDelivery.getDay()] + ' ' + MONTHS_OF_THE_YEAR[estimatedDelivery.getMonth()] + ' ' + estimatedDelivery.getDate() + ', ' + estimatedDelivery.getFullYear()
					};
				} else {
					var fulfillmentDateStart = new Date(parseInt(theme.checkout.attributes.availability_window_start) * 1000);
					var fulfillmentDateEnd = new Date(parseInt(theme.checkout.attributes.availability_window_end) * 1000);
					fulfillmentInfo = {
						type: theme.checkout.attributes.fulfillment_type === "in_store_pickup" ? "pick-up" : theme.checkout.attributes.fulfillment_type === "local" ? "local" : "",
						date: DAYS_OF_THE_WEEK[fulfillmentDateStart.getDay()] + ' ' + MONTHS_OF_THE_YEAR[fulfillmentDateStart.getMonth()] + ' ' + fulfillmentDateStart.getDate() + ', ' + fulfillmentDateStart.getFullYear(),
						start_time: fulfillmentDateStart.toLocaleString('en-US', { hour: 'numeric', hour12: true }),
						end_time: fulfillmentDateEnd.toLocaleString('en-US', { hour: 'numeric', hour12: true })
					};
				}
				return fulfillmentInfo;
			}

			// Functions to execute on page load
			function initialize() {
				verifyAttributes();
				updatePage();

				if (currentStep() == 'contact_info' && theme.checkout.attributes.fulfillment_type != 'in_store_pickup') {
					$('.step__footer__continue-btn').off('click.validate_zip').on('click.validate_zip', function (e) {
						e.preventDefault();
						validateContactForm();
					});
				} else if (currentStep() == 'thank_you') {
					var fulfillmentInfo = estimateDelivery();

					if (fulfillmentInfo.type && theme.checkout.order_status != 'Canceled') {
						var content = '<h2 class="os-step__title">Información de ' + fulfillmentInfo.type + '</h2>' + '<p>Su orden está programada para ' + fulfillmentInfo.type + ' el <strong>' + fulfillmentInfo.date;

						if (fulfillmentInfo.type == "local" && fulfillmentInfo.start_time && fulfillmentInfo.end_time) {
							content += '</strong> entre <strong>' + fulfillmentInfo.start_time + '</strong> y <strong>' + fulfillmentInfo.end_time;
						} else if (fulfillmentInfo.type == "local") {
							content += '</strong> después de <strong>' + fulfillmentInfo.start_time;
						}

						content += '</strong>.</p>';

						$(content).insertAfter('.os-step__description');
					}

					// Update "shipping address" text to pick up
					if (theme.checkout.attributes.fulfillment_type == 'in_store_pickup') {
						$('h3').each(function () {
							var $this = $(this);
							if ($this.text().handleize() == 'shipping-address') {
								$this.text('Pickup address');
								$this.siblings('address.address').html($('.store-location .store-address').html());
							}
						});

						$('.os-step__title').each(function () {
							var $this = $(this);
							if ($this.text().handleize() == 'your-shipment-is-confirmed') {
								$this.text('Tu recogida está confirmada');
							}
						});
					}
				}
			}

			pickupDisplay();
		});
	}
})(window.theme, jQuery);
(function (theme, $) {
	/**
  * Class returning the slot times
  */
	var ShippingSchedule = function () {
		/**
   * Returns the delivery times if they're okay
   *
   * @param {string} [zip] - zipcode of the item
   * @constructs ShippingSchedule
   * @memberof ShippingSchedule
   */
		function ShippingSchedule() {
			_classCallCheck(this, ShippingSchedule);

			this.user_location = !!theme.checkout ? theme.checkout.attributes._user_location : theme.cart.content.attributes._user_location;

			this.store_id = !!theme.checkout ? theme.checkout.attributes.store_id : theme.cart.content.attributes.store_id;
		}

		_createClass(ShippingSchedule, [{
			key: 'getPickupTimes',
			value: function getPickupTimes() {
				if (!this.store_id) {
					return $.when();
				}

				var params = {
					'store_id': this.store_id
				};

				return $.get('/apps/meat-me/in_store_pickup_availability_windows', params).fail(function (e) {
					console.error('failure', e);
				});
			}
		}, {
			key: 'getDeliveryTimes',
			value: function getDeliveryTimes() {
				if (!this.store_id) {
					return $.when();
				}

				var params = {
					'store_id': this.store_id,
					'customer_zipcode': this.user_location
				};

				return $.get('/apps/meat-me/ship_from_store_availability_windows', params).fail(function (e) {
					console.error('failure', e);
				});
			}
		}, {
			key: 'getGroundShippingTimes',
			value: function getGroundShippingTimes() {
				if (!this.store_id) {
					return $.when();
				}

				var params = {
					'store_id': this.store_id,
					'customer_zipcode': this.user_location
				};

				return $.get('/apps/meat-me/ground_availability_windows', params).fail(function (e) {
					console.error('failure', e);
				});
			}
		}]);

		return ShippingSchedule;
	}();

	theme.shipping_schedule = new ShippingSchedule();
})(window.theme = window.theme || {}, jQuery);

if (theme && theme.template && theme.template.suffix === 'delivery') {
	(function () {
		var DEFAULTS = $.extend({
			// These exist as DOM elements as ids
			templates: {
				time: 'js-time-template',
				timeframe: 'js-timeframe-template',
				date: 'js-date-template'
			},
			time_offset: 1,
			fulfillment_type: '', // {("in_store_pickup"|"local"|"ground")}
			// Selectors for updating the information
			selectors: {
				unavailable: '.no-available-window',
				container: '.delivery-picker',
				start: '.js-time-start',
				end: '.js-time-end',
				day: '.js-day',
				month: '.js-month',
				date: '.js-date',
				time: '.js-time',
				select_date: 'js-select-date',
				active_date: 'js-active-date',
				select_time: 'js-select-time',
				active_time: 'js-active-time'
			},
			// Slider settings
			slider: {
				dates: {
					selector: '#dates',
					settings: {
						slidesToScroll: 1,
						slidesToShow: 4,
						arrows: true,
						prevArrow: $('.delivery-nav--prev.dates'),
						nextArrow: $('.featured-collection__custom-next, .delivery-nav--next.dates'),
						infinite: false,
						centerMode: false,
						autoplay: false,
						responsive: [{
							breakpoint: 996,
							settings: {
								centerMode: false
							}
						}, {
							breakpoint: 475,
							settings: {
								slidesToShow: 3
							}
						}, {
							breakpoint: 390,
							settings: {
								slidesToShow: 2
							}
						}]
					}
				},
				timetable: {
					selector: '#timetable',
					settings: {
						dots: false,
						slidesToScroll: 1,
						slidesToShow: 4,
						variableWidth: true,
						prevArrow: $('.featured-collection__custom-prev, .delivery-nav--prev.timetable'),
						nextArrow: $('.featured-collection__custom-next, .delivery-nav--next.timetable'),
						infinite: false,
						centerMode: false,
						autoplay: false,
						responsive: [{
							breakpoint: 996,
							settings: {
								prevArrow: $('.featured-collection__custom-prev, .delivery-nav--prev.timetable'),
								nextArrow: $('.featured-collection__custom-next, .delivery-nav--next.timetable'),
								infinite: true,
								centerMode: false
							}
						}, {
							breakpoint: 475,
							settings: {
								slidesToShow: 3
							}
						}, {
							breakpoint: 390,
							settings: {
								slidesToShow: 2
							}
						}]
					}
				}
			}
		}, {});

		var TemplateFactory = function () {
			function TemplateFactory(templates) {
				_classCallCheck(this, TemplateFactory);

				this.templates = {};

				// Get templates from the DOM
				for (var i = 0, keys = Object.keys(templates); i < keys.length; i++) {
					try {
						this.templates[keys[i]] = document.getElementById(templates[keys[i]]).innerHTML.trim();
					} catch (e) {
						console.warn('The template with id:' + templates[keys[i]] + ' could not be found in the DOM.');
					}
				}
			}

			// Returns a jQuery element if the template exists in the DOM


			_createClass(TemplateFactory, [{
				key: 'createTemplateElement',
				value: function createTemplateElement(template_name) {
					if (this.templates[template_name]) {
						return $(this.templates[template_name]);
					}
				}
			}]);

			return TemplateFactory;
		}();

		/**
   * Class that generates the double slick slider
   */


		var DatePickerGenerator = function () {
			function DatePickerGenerator(options) {
				_classCallCheck(this, DatePickerGenerator);

				this.settings = $.extend({}, DEFAULTS, options);
				this.factory = new TemplateFactory(this.settings.templates);

				if (!this.settings.fulfillment_type) {
					return false;
				}

				// Initialize the slides
				var dates_options = this.settings.slider.dates;
				var timetable_options = this.settings.slider.timetable;

				try {
					this.slides = {
						dates: $(dates_options.selector).slick(dates_options.settings),
						timetable: $(timetable_options.selector).slick(timetable_options.settings)
					};
				} catch (e) {
					console.error(e);
				}

				this.update();
			}

			_createClass(DatePickerGenerator, [{
				key: 'submitTime',
				value: function submitTime(e) {
					var _this16 = this;

					e.preventDefault();

					var cart_attributes = void 0,
					    basic_attributes = {
						store_id: theme.shipping_schedule.store_id,
						local_reservation_id: '', // Always clear local reservation id
						note: $('#DeliveryNote').val() || "",
						is_gift: $('#gift-option-active').prop('checked'),
						gift_note: $('#gift-option-active').prop('checked') ? $('#gift-option-note').val() : null
					};

					var chosen_slide = void 0;
					if (this.slides.timetable.slick('getSlick').$slides) {
						chosen_slide = this.slides.timetable.slick('getSlick').$slides.filter('.' + this.settings.selectors.active_time);
					}

					switch (this.settings.fulfillment_type) {
						case 'in_store_pickup':
							cart_attributes = $.extend({
								availability_window_start: chosen_slide.data('window-start'),
								availability_window_end: chosen_slide.data('window-end')
							}, basic_attributes);
							break;
						//TODO: estimated delivery attribute
						case 'ground':
							cart_attributes = $.extend({
								estimated_delivery: chosen_slide.data('window-start'),
								availability_window_start: chosen_slide.data('window-start'),
								availability_window_end: chosen_slide.data('window-end'),
								availability_window_id: chosen_slide.data('window-id'),
								availability_window_expiration: chosen_slide.data('window-expiration')
							}, basic_attributes);
							break;
						case 'local':
							cart_attributes = $.extend({
								availability_window_start: chosen_slide.data('window-start'),
								availability_window_end: chosen_slide.data('window-end'),
								availability_window_id: chosen_slide.data('window-id'),
								availability_window_expiration: chosen_slide.data('window-expiration')
							}, basic_attributes);
							break;
					}

					theme.cart.updateAttributes(cart_attributes).then(function (cart) {
						var checkout_link = '/checkout';
						var fulfillment_change = localStorage.getItem('fulfillment_change');

						if (fulfillment_change) {
							checkout_link += '?step=contact_information';
							localStorage.removeItem('fulfillment_change');

							if (_this16.settings.fulfillment_type != 'in_store_pickup') {
								checkout_link += '&checkout[shipping_address][address1]=\n\t\t\t\t\t\t\t\t\t&checkout[shipping_address][address2]=\n\t\t\t\t\t\t\t\t\t&checkout[shipping_address][city]=\n\t\t\t\t\t\t\t\t\t&checkout[shipping_address][country]=\n\t\t\t\t\t\t\t\t\t&checkout[shipping_address][province]=\n\t\t\t\t\t\t\t\t\t&checkout[shipping_address][zip]=';
							}
						}

						window.location.href = checkout_link;
					}).fail(function (e) {
						console.error('failure', e);
					});
				}
			}, {
				key: 'update',
				value: function update() {
					var _this17 = this;

					// Hide the section until the times are returned
					$(this.settings.selectors.unavailable).fadeOut();
					$(this.settings.selectors.container).css('display', 'block').removeClass('is-unavailable').addClass('is-updating');

					// Grabbing the latest delivery times based on fulfillment_type
					switch (this.settings.fulfillment_type) {
						case 'in_store_pickup':
							this.times = theme.shipping_schedule.getPickupTimes();
							break;
						case 'local':
							this.times = theme.shipping_schedule.getDeliveryTimes();
							break;
						case 'ground':
							this.times = theme.shipping_schedule.getGroundShippingTimes();
						default:
							this.times = Promise.resolve(this.times || []);
					}

					// Generated the date and time slides based on the times
					this.times.then(function (times) {
						return _this17.generateSlides(times);
					})
					// Failed to load the times
					.catch(function (e) {
						$(_this17.settings.selectors.container).css('display', 'none').addClass('is-unavailable');
						$(_this17.settings.selectors.unavailable).fadeIn();
					}).then(function () {
						return $(_this17.settings.selectors.container).removeClass('is-updating');
					});
				}
			}, {
				key: 'generateSlides',
				value: function generateSlides(times) {
					var _this18 = this;

					// Remove all slides, then proceed...
					this.slides.dates.slick('removeSlide', null, null, true);
					this.slides.timetable.slick('removeSlide', null, null, true);

					var all_windows = times.window || null;

					if (all_windows) {
						var unavailable_windows = times.unavailable_windows || [];

						all_windows = all_windows.filter(function (timeslot) {
							return timeslot.start_time > 0;
						}).map(function (timeslot) {
							timeslot.is_available = true;
							return timeslot;
						});

						if (unavailable_windows.length) {

							unavailable_windows = unavailable_windows.filter(function (timeslot) {
								return timeslot.start_time > 0;
							}).map(function (timeslot) {
								timeslot.is_available = false;
								return timeslot;
							});

							all_windows = all_windows.concat(unavailable_windows);
							all_windows.sort(this.sortWindowByStartTime);
						}

						// Array to keep track of the dates added during the iteration through the times
						var dates = [];
						var hasAvailableTime = true;
						var $currentDateSlide = void 0;
						var $firstAvailableDateSlide = void 0;

						all_windows.forEach(function (timeslot, i) {
							// For shipping windows, show a max of 5 days
							if (_this18.settings.fulfillment_type !== 'in_store_pickup' && Object.keys(dates).length > 5) {
								return;
							}

							// Assuming the following format for ${timeslot.start_time}: '0'
							var date_timestamp = new Date(timeslot.start_time * 1000);
							var date_index = date_timestamp.toDateString();

							// Number of days ahead to allow picking
							var day = 1000 * 60 * 60 * 24;
							var days_ahead = _this18.settings.fulfillment_type === 'in_store_pickup' ? 4 : 7;
							var today = new Date();
							var timestamp_ahead = new Date(today.getMonth() + 1 + '/' + today.getDate() + '/' + today.getFullYear()).getTime() + days_ahead * day;

							// Prevents the duplicates of dates
							if (!dates[date_index] && date_timestamp.getTime() < timestamp_ahead) {
								dates[date_index] = timeslot.start_time;
								$currentDateSlide = _this18.loadDateSlide(timeslot);
							}

							if (timeslot.is_available && hasAvailableTime) {
								hasAvailableTime = false;
								$firstAvailableDateSlide = $currentDateSlide;
							}

							// Add time or timeslot depending on the shipping method
							switch (_this18.settings.fulfillment_type) {
								case 'in_store_pickup':
									_this18.loadTimeSlide(timeslot);
									break;
								case 'ground':
									break;
								case 'local':
									_this18.loadTimeframeSlide(timeslot);
									break;
							}
						});
						$firstAvailableDateSlide.trigger('click');
					} else {
						var windows = times.windows.filter(function (timeslot) {
							return timeslot.start_time > 0;
						}).map(function (timeslot) {
							timeslot.is_available = true;
							return timeslot;
						});

						// case 'ground'
						for (var i = 0; i < windows.length; i++) {
							this.loadDateSlide(windows[i]);
							this.loadTimeframeSlide(windows[i]);
						}
						this.slides.dates.slick('getSlick').$slides.eq(0).trigger('click');
					}
				}
			}, {
				key: 'loadDateSlide',
				value: function loadDateSlide(time) {
					var _this19 = this;

					var date = time.constructor.name == 'Date' ? time : new Date(time.start_time * 1000);
					var formatted_date = this.getFormattedDate(date);

					// If the slide doesnt already exist
					var $slide = this.factory.createTemplateElement('date');

					// Populate the slide with the proper date
					$slide.find(this.settings.selectors.day).html('' + date.toLocaleString('en-us', { weekday: 'long' })).end().find(this.settings.selectors.month).html('' + date.toLocaleString('en-us', { month: 'long' })).end().find(this.settings.selectors.date).html('' + date.getDate()).end().attr('data-date', formatted_date).addClass(this.settings.selectors.select_date).on('click', function (e) {
						_this19.filterTimes(e);
					});

					// Add the date slide to the dates slider
					this.slides.dates.slick('slickAdd', $slide);
					return $slide;
				}
			}, {
				key: 'getFormattedDate',
				value: function getFormattedDate(date) {
					var dd = date.getDate();
					var mm = date.getMonth() + 1; //0 index
					var yyyy = date.getFullYear();

					// Add zeros
					if (dd < 10) {
						dd = '0' + dd;
					}
					if (mm < 10) {
						mm = '0' + mm;
					}

					return yyyy + '-' + mm + '-' + dd;
				}
			}, {
				key: 'loadTimeSlide',
				value: function loadTimeSlide(timeslot) {
					var _this20 = this;

					var date = new Date(timeslot.start_time * 1000);
					var formatted_date = this.getFormattedDate(date);

					var $slide = this.factory.createTemplateElement('time');

					var time = this.getFormattedTimeObject(date);

					var attr = {
						'data-date': formatted_date,
						'data-window-start': timeslot.start_time,
						'data-window-end': timeslot.end_time
					};

					$slide.find(this.settings.selectors.time).html(time.hour + ' <span class="meridiem">' + time.meridiem + '</span>').end().attr(attr).addClass(this.settings.selectors.select_time).on('click', function (e) {
						_this20.selectTime(e);
					});

					this.slides.timetable.slick('slickAdd', $slide);
					return $slide;
				}
			}, {
				key: 'loadTimeframeSlide',
				value: function loadTimeframeSlide(timeslot) {
					var _this21 = this;

					var start_date = new Date(timeslot.start_time * 1000);
					var end_date = new Date(timeslot.end_time * 1000);
					var formatted_date = this.getFormattedDate(start_date);

					var $slide = this.factory.createTemplateElement('timeframe');
					var start_time = this.getFormattedTimeObject(start_date);
					var end_time = this.getFormattedTimeObject(end_date);

					var attr = {
						'data-date': formatted_date,
						'data-window-start': timeslot.start_time,
						'data-window-end': timeslot.end_time,
						'data-window-id': timeslot.id,
						'data-window-expiration': timeslot.expiration
					};

					$slide.find(this.settings.selectors.start).html(start_time.hour + ' <span class="meridiem">' + start_time.meridiem + '</span>').end().find(this.settings.selectors.end).html(end_time.hour + ' <span class="meridiem">' + end_time.meridiem + '</span>').end().attr(attr).addClass(this.settings.selectors.select_time);

					if (!timeslot.is_available) {
						$slide.addClass('time-block--unavailable');
					} else {
						$slide.on('click', function (e) {
							_this21.selectTime(e);
						});
					}

					this.slides.timetable.slick('slickAdd', $slide);
					return $slide;
				}
			}, {
				key: 'getFormattedTimeObject',
				value: function getFormattedTimeObject(date) {
					var H = date.getHours();
					return {
						"hour": H % 12 || 12,
						"meridiem": H < 12 ? 'AM' : 'PM'
					};
				}
			}, {
				key: 'filterTimes',
				value: function filterTimes(e) {
					e.preventDefault();

					var selectors = this.settings.selectors;

					// Reset everything
					this.slides.dates.slick('getSlick').$slidesCache.removeClass(selectors.active_date);
					this.slides.timetable.slick('slickUnfilter');

					// Set current date as active, @TODO: make more generic
					$(e.currentTarget).addClass(selectors.active_date);

					var day_available = this.settings.fulfillment_type == 'ground';
					if (this.slides.timetable.slick('getSlick').$slides) {
						// Filter based on the date
						var formatted_date = $(e.currentTarget).data('date');
						this.slides.timetable.slick('slickFilter', '[data-date="' + formatted_date + '"]');

						// Initialize to the first available slide of the timetable
						if ($('.' + selectors.active_time, this.slides.timetable).length) {
							day_available = true;
						} else {
							this.slides.timetable.slick('getSlick').$slides.each(function () {
								var $slide = $(this);
								if (!$slide.hasClass('time-block--unavailable')) {
									$slide.trigger('click');
									day_available = true;
									return false;
								}
							});
						}
					}
					$('.js-submit-time').prop('disabled', !day_available);

					return this.slides.timetable.slick('getSlick').$slides;
				}
			}, {
				key: 'selectDate',
				value: function selectDate(e) {
					e.preventDefault();

					var selectors = this.settings.selectors;
					// Reset active
					this.slides.dates.slick('getSlick').$slidesCache.removeClass(selectors.active_date);

					// Set current date as active, @TODO: make more generic
					$(e.currentTarget).addClass(selectors.active_date);
				}

				// On click of time

			}, {
				key: 'selectTime',
				value: function selectTime(e) {
					e.preventDefault();

					var selectors = this.settings.selectors;
					// Reset active
					this.slides.timetable.slick('getSlick').$slidesCache.removeClass(selectors.active_time);

					// Set current date as active, @TODO: make more generic
					$(e.currentTarget).addClass(selectors.active_time);
				}
			}, {
				key: 'sortWindowByStartTime',
				value: function sortWindowByStartTime(window_one, window_two) {
					if (window_one.start_time < window_two.start_time) return -1;
					if (window_one.start_time > window_two.start_time) return 1;
					return 0;
				}
			}]);

			return DatePickerGenerator;
		}();

		var ship_method = theme.cart.content.attributes.fulfillment_type || 'in_store_pickup';

		window.DatePickerGenerator = new DatePickerGenerator({ 'fulfillment_type': ship_method });

		// Submit the date
		$('.js-submit-time').on('click', function (e) {
			window.DatePickerGenerator.submitTime(e);
		});
	})();
}
function initScrollMore() {
	var $prod_list = $('.order-summary__section--product-list');
	$prod_list.find('.order-summary__section__content').addClass('js-cart-scroll-container');

	if (!$('.scroll-more-container').length) {
		var scrollMore = '<div class="scroll-more-container">' + '<span class="scroll-more-widget"><i class="icon icon-chevron-down"></i>Scroll for more items</span>' + '</div>';
		$(scrollMore).insertBefore($prod_list.find('.js-cart-scroll-container'));
	}

	$('.product-table tbody').addClass('js-cart-item-list');
	bindCartBodyScroll();
}

function bindCartBodyScroll() {
	// Show the scroll if not enough items in the cart
	var cartItemsHeight = Math.max.apply(null, $('.js-cart-item-list').get().map(function (e) {
		return $(e).height();
	}));
	var visibleCartItemsHeight = $('.js-cart-scroll-container').height();
	var showScroll = cartItemsHeight > visibleCartItemsHeight;

	if (showScroll) {
		$('.scroll-more-container').fadeIn();

		$(".js-cart-scroll-container").on('scroll', function (e) {

			if (showScroll) {
				if (e.target.scrollTop == 0) {
					$('.scroll-more-container').fadeIn();
				} else if (e.target.scrollTop != 0) {
					$('.scroll-more-container').fadeOut();
				}
			}
		});
	}
}
(function ($, theme) {
	var updateProductsInventory = function updateProductsInventory(inventory) {
		var products = theme.products;

		// Note: Faster for loop for iterating through an object
		// without skipping loop if the property is from prototype

		var _loop = function _loop(i, keys) {

			var product = products[keys[i]];

			// Iterate through all the variants to update the quantity of the items in the global
			product.variants.forEach(function (variant) {
				var variant_id = variant.id;

				try {
					variant.inventory_quantity = inventory[product.id].quantity;
				} catch (e) {
					console.warn('updateProductsInventory::The variant with the following id: ' + variant_id + ' is unavailable, its inventory will be updated to 0');
					variant.inventory_quantity = 0;
				}

				// update the variant selector
				if (theme.product_vs && product.handle in theme.product_vs) {
					theme.product_vs[product.handle].forEach(function (vs) {
						vs.elements.$selectors.trigger('change');
					});
				}
			});
		};

		for (var i = 0, keys = Object.keys(products); i < keys.length; i++) {
			_loop(i, keys);
		}
		// Show the add to carts
		$('.product-tile__atc').addClass('is-loaded');
	};

	theme.store_inventory = JSON.parse(window.localStorage.getItem('store_inventory')) || {};
	var updateInventoryByStore = function updateInventoryByStore(store_id) {
		return $.get('/apps/meat-me/product_availability', { store_id: store_id }).done(function (data) {
			// Check data, then if true
			var store_inventory = {};
			data.inventory.map(function (product) {
				return store_inventory[product.product_id] = product;
			});

			// Keep on a global object
			theme.store_inventory = store_inventory;
			try {
				window.localStorage.setItem('store_inventory', JSON.stringify(store_inventory));
			} catch (e) {
				// See https://developer.mozilla.org/en-US/docs/Web/API/Storage/setItem
			}
			if (!!theme.products) {
				updateProductsInventory(store_inventory);
			}
			$(document).trigger('inventory_loaded', store_inventory);
		}).fail(function (e) {
			console.error('updateProductsInventory::Failed to load the product\'s inventory', e);
		});
	};
	theme.updateInventoryByStore = updateInventoryByStore;

	// Initialize
	if (theme.cart.content.attributes && theme.cart.content.attributes.store_id) {
		var store_id = theme.cart.content.attributes.store_id;
		if (window.localStorage.getItem('user_store')) {
			store_id = JSON.parse(window.localStorage.getItem('user_store')).id;
		}
		updateInventoryByStore(store_id);
	}
})(jQuery, window.theme = window.theme || {});
// ------------------------------
//  Checkout Inventory
// ------------------------------
(function (theme, $) {
	var checkInventory = function checkInventory(store_id, cart_items) {
		return theme.updateInventoryByStore(store_id).then(function (data) {
			return cart_items.filter(function (item) {
				return !(item.product_id in theme.store_inventory) || item.quantity > theme.store_inventory[item.product_id].quantity;
			}).map(function (item) {
				item.quantity = item.product_id in theme.store_inventory ? theme.store_inventory[item.product_id].quantity : 0;
				return item;
			});
		}, function (e) {
			console.error('updateProductsInventory::Failed to load the product\'s inventory', e);
			return [];
		});
	};

	function unavailableItemTemplate(item) {
		var quantity = item.product_id in theme.store_inventory ? theme.store_inventory[item.product_id].quantity : 0;
		var item_str = '<div class="unavailable-items__item js-unavailable-item" data-id="' + item.id + '">' + '<div class="unavailable-item__image-container">' + ('<a class="unavailable-item__link discrete" href="' + item.url + '">') + ('<img class="unavailable-item__image" src="' + theme.utils.getSizedImageUrl(item.image, 'x500') + '" alt="' + item.title + '">') + '</a>' + '</div>' + '<div>' + ('<h4 class="unavailable-item__title">' + item.product_title + '</h4>') + ('<h4 class="unavailable-item__title unavailable-item__title--removed">' + theme.locales.cart.unavailable.quantity + ' ' + quantity + '</h4>') + '</div>' + '<div class="unavailable-item__price">' + '<span class="price">' + (item.original_price > item.price ? '<span class="compare-at-price">' + theme.utils.toMoney(item.original_price, { cents: true }) + '</span>&nbsp;' : '') + ('' + theme.utils.toMoney(item.properties && item.properties._price || item.price, { cents: true })) + '</span>' + '</div>' + '</div>';
		return item_str;
	}

	$(function () {
		if (!theme.cart.content.attributes) {
			return;
		}

		var $submit = $('.js-submit-time').prop('disabled', true);
		checkInventory(theme.cart.content.attributes.store_id, theme.cart.content.items).then(function (cart_updates) {
			if (!cart_updates.length) {
				$submit.prop('disabled', false);
				$('.js-active-date').click();
				return;
			}
			var $confirm = $('<button class="btn btn__primary">' + theme.locales.cart.unavailable.confirm + '</button>');
			var heading_pluralization = cart_updates.length == 1 ? 'singular' : 'plural';
			var items = cart_updates.map(unavailableItemTemplate).join('');
			$('.js-unavailable-container .unavailable-items__heading').text(cart_updates.length + ' ' + theme.locales.cart.unavailable.title[heading_pluralization]);
			$('.js-unavailable-container .unavailable-items__subheading').text(theme.locales.cart.unavailable.subtitle);
			$('.js-unavailable-items').append(items);
			$('.js-unavailable-items').append($confirm);
			$('.js-cart-scroll-container').scrollTop(0);
			$('.js-unavailable-container').slideDown();
			$confirm.on('click', function (event) {
				theme.cart.update(cart_updates.map(function (item) {
					item.id = item.key;
					return item;
				})).then(function (e) {
					window.location.reload();
				});
			});
		});
	});
})(window.theme = window.theme || {}, jQuery);