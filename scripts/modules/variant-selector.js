/**
 * VARIANT SELECTOR LIBRARY
 *
 * @description Handles selection of variants, determines state of a selection, and broadcasts related events
 * @namespace variantSelector
 */

((theme, $) => {
  /**
   * The VariantSelector manages attaching events and triggers between
   * variant selector elements and the variant selector engine.
   * The state of each Option is stored as the value of that option's input element (referred to as an "option_selector").
   * The combination of all "option_selector" values is referred to as the "selection".
   * The state of the currently selected Variant is stored as an input element in the product form (referred to as "id_field").
   * When the value of an "option_selector" changes, this library determines if the current "selection" is Complete, Illegal, or Incomplete. If it's Complete, it changes the "id_field".
   * Settings can be specified in the constructor or a 'data-variant-selector' attribute
   * on the container.
   * @class
   * @example
   * //<div class="js-my-variant-selector" data-variant-selector="{ update_atc: false }">
   * //    <!-- ... -->
   * //</div>
   * let variant_selector = new VariantSelector($('.js-my-variant-selector'), { selectors: { atc_button: '.js-my-atc' }});
   */
  class VariantSelector {
    /**
     *
     * @param {jQuery} $container - The container encompassing all variant selector DOM elements
     * @param {Object} [settings] - Configurable Variant Selector settings
     * @param {Object} [settings.selectors] - Selectors for selecting DOM elements
     * @param {string} [settings.selectors.option_selector='.js-option-selector'] - Input elements for selecting a variant option's value.
     * The option's name should be in the name attribute and its value should be in the value attribute of the input. Note that these elements can be outside of the form, as option values are not used when adding to cart- only the Variant ID.
     * @param {string} [settings.selectors.id_field='[name="id"]'] - Selector for form elements specifying the selected variant by id.
     * This is usually some sort of input element with name="id", and its value (a Variant ID) will be used when adding to cart.
     * @param {string} [settings.selectors.$atc_button='[type="submit"]'] - Selector for the Add to Cart button.
     * This is usually the submit button for your form. It will get enabled/disabled based on the selected variant and whether it is in stock.
     * @param {Boolean} [settings.update_atc=true] - Whether the atc button show be enabled/disabled
     * @param {Boolean} [settings.update_id_field=true] - Whether the id field should be updated
     * @param {boolean} [settings.reset_selection=false] - Whether to reset less significant options when a more significant one is selected
     * @constructs VariantSelector
     *
     */
    constructor($container, settings) {

      const defaults = {
        selectors: {
          option_selector: '.js-option-selector',
          id_field: '[name="id"]',
          atc_button: '[type="submit"]'
        },
        update_atc: true,
        update_id_field: true,
        reset_selection: false
      };

      this.$container = $container;

      let data_options = this.$container.data('variant-selector');
      this.options = $.extend(true, {}, defaults, data_options, settings);

      this.elements = {
        $id_field: $(this.options.selectors.id_field, this.$container),
        $atc_button: $(this.options.selectors.atc_button, this.$container),
        $option_selectors: $(this.options.selectors.option_selector, this.$container)
      };

      // Determine whether the id field is a set of radio buttons
      // and should be checked
      let id_field_type = this.elements.$id_field.attr('type');
      this.check_id_field = id_field_type && id_field_type.toLowerCase() === 'radio';

      if (this.options.update_atc) {
        this.$container.on('VariantSelector:selectionComplete', (event, variant) => {
          if (this.options.update_id_field) {
            this.setIdField(variant.id);
          }

          if (variant.available && (variant.inventory_policy == "continue" || variant.inventory_quantity > 0)) {
            this.enableAtc();
          } else {
            this.disableAtc();
          }
        });
        this.$container.on('VariantSelector:selectionIllegal', () => this.disableAtc());
        this.$container.on('VariantSelector:selectionIncomplete', () => this.disableAtc());
      } else if (this.options.update_id_field) {
        this.$container.on('VariantSelector:selectionComplete', (event, variant) => {
          this.setIdField(variant.id);
        });
      }

      if (this.elements.$option_selectors.length > 0) {
        // Create the variant selector object with associated fields and selected values
        this.variant_selector = new VariantSelectorEngine({
          product_handle: this.$container.data('product-handle'),
          selected_values: this.elements.$option_selectors.get().reduce((acc, cur) => {
            if (cur.checked) {
              acc[cur.getAttribute('name')] = cur.value;
            }
            return acc;
          }, {}),
          $event_root: this.$container,
          reset_selection: this.options.reset_selection
        });

        // Set the PDP's (Product Display Page's) radio buttons or select dropdowns as triggers for the variant selector
        this.elements.$option_selectors.each((index, element) => {
          if (element.tagName === 'SELECT') {
            this.variant_selector.addTrigger($(element), 'change', element.getAttribute('name'), () => element.value)
          } else {
            this.variant_selector.addTrigger($(element), 'change', element.getAttribute('name'), element.value)
          }
        });
      } else {
        // Create the variant selector object with associated fields and selected values
        this.variant_selector = new VariantSelectorEngine({
          product_handle: this.$container.data('product-handle'),
          $event_root: this.$container,
          reset_selection: this.options.reset_selection
        });

        // When we've selected a variant
        this.elements.$id_field.on('change', event =>
          this.variant_selector.setVariant(parseInt(event.target.value))
        );

        // Set the initial selection
        if (!this.check_id_field) {
          this.variant_selector.setVariant(parseInt(this.elements.$id_field.val()));
        } else {
          let $selected_radio_button = this.elements.$id_field.filter(':checked');

          if ($selected_radio_button.length > 0) {
            this.variant_selector.setVariant(parseInt($selected_radio_button.val()));
          }
        }
      }
    }

    /**
     * Enable the Add to Cart button
     * @memberof VariantSelector
     */
    enableAtc() {
      this.elements.$atc_button.prop('disabled', false);
    }

    /**
     * Disable the Add to Cart button
     * @memberof VariantSelector
     */
    disableAtc() {
      this.elements.$atc_button.prop('disabled', true);
    }

    /**
     * Update the form's id field with the currently selected variant
     * @param {number} variantId - The selected variant
     * @memberof VariantSelector
     */
    setIdField(variantId) {
      if (this.check_id_field) {
        this.elements.$id_field
          .filter((index, element) => parseInt(element.value) === variantId)
          .prop("checked", true);
      } else {
        this.elements.$id_field.val(variantId);
      }
    }
  }

  /**
   * Variant selector class holds the product and its
   * variants, determines state of the variant selector based
   * on selected options
   * @example
   * // Example construction configurations
   * let settings = {};
   * settings.product_handle = 'green-top';
   * settings.selected_values = {
   *     'color': $('.product__form-swatches:checked')
   * };
   *
   * let variant_selector = new VariantSelectorEngine(settings);
   */
  class VariantSelectorEngine {

    /**
     * @constructs VariantSelectorEngine
     * @memberof VariantSelectorEngine
     * @param {Object} settings - Variant Selector settings
     * @param {string} settings.product_handle - Product handle for this variant selector
     * @param {Object.<string, string>} [settings.selected_values] - A map of option names to values {"option_name": "value", ... } to indicates preselected values
     * @param {jQuery} [settings.$event_root=$()] - Root element for triggering events
     * @param {boolean} [settings.reset_selection=false] - Whether to reset less significant options when a more significant one is selected
     */
    constructor(settings) {
      this.settings = settings;
      this.product = theme.products.list[settings.product_handle];
      this.$event_root = settings.$event_root || $();
      this.reset_selection = settings.reset_selection || false;
      this.option_order = [];

      // Create a map of option_names to option values
      this.variant_options = this.product.options_with_values.reduce((acc, cur) => {
        acc[cur.name] = new VariantOption(cur, this.$event_root);
        return acc;
      }, {});

      if (this.reset_selection) {
        this.option_order = this.product.options_with_values.map(option => option.name);
      }

      if (this.settings.selected_values) {
        // Pre-select default options
        Object.keys(this.settings.selected_values).forEach(option =>
          this.variant_options[option].selected = this.settings.selected_values[option]
        );

        this.updateVariantSelector();
      }
    }

    /**
     * A getvalue function can be passed to dynamically determine the value of a trigger
     * @callback getOptionTriggerValue
     * @param {jQuery} $element - The DOM element triggering the option change
     * @returns {string} The selected value
     */

    /**
     * Add a trigger to select a specific value for an option
     * @param {jQuery} $element - DOM element triggering an event
     * @param {string} event - Event name
     * @param {string} name - Option name being updated
     * @param {(string|getOptionTriggerValue)} value - Can be a string or a callback function to get the value
     * @memberOf VariantSelectorEngine
     *
     * @example
     * // Some examples for different types of elements that could be
     * // used to select options
     *
     * // A simple button that sets a single value
     * variant_selector.addTrigger($('product__button-green'), 'click', 'color', 'green');
     *
     * // A set of radio buttons for a single option
     * // (for example a set of colour swatches)
     * $('product__color-swatch').each((index, element) =>
     *     variant_selector.addTrigger($(element), 'change', 'color', element.value)
     * );
     *
     * // An example where all selectors are selected and the option is determined procedurally
     * $('product__selector').each((index, element) =>
     *     variant_selector.addTrigger($(element), 'change', element.getAttribute('name'), element.value)
     * );
     *
     * // An example where instead of setting the value, a function to retrieve the value is provided.
     * // Useful for cases like dropdown boxes.
     * const $color_dropdown = $('product__color-dropdown');
     * variant_selector.addTrigger($color_dropdown, 'change', 'color', () => $color_dropdown.val());
     */
    addTrigger($element, event, name, value) {
      // Attach the event
      $element.on(event, () => {
        let select_value;

        // Determine if we have the value or must call the function
        if (typeof value === 'function') {
          select_value = value($element);
        } else {
          select_value = value;
        }

        this.updateSelection(name, select_value);
      });
    }

    /**
     * Update the variant selector with a new value for an option and
     * trigger events
     *
     * @param {string} option_name - The name of the option being updated
     * @param {string} option_value - The new value of the updated option
     * @fires VariantSelectorEngine#VariantSelector:selectionUpdated
     */
    updateSelection(option_name, option_value) {
      this.variant_options[option_name].selected = option_value;

      if (this.reset_selection) {
        let start_resetting = false;
        this.option_order.forEach((option) => {
          if (option === option_name) {
            start_resetting = true;
          } else if (start_resetting) {
            this.variant_options[option].selected = undefined;
          }
        });
      }

      this.updateVariantSelector();
    }

    /**
     * Directly set the variant selected by ID
     *
     * @param {number} variant_id - Variant Id to select
     * @fires VariantSelectorEngine#VariantSelector:selectionUpdated
     * @example
     * // Example setting variants based on events from radio buttons
     * $variant_radios.on('change', event =>
     *     variant_selector.setVariant(parseInt(event.target.value))
     * );
     */
    setVariant(variant_id) {
      let variant = this.product.variants.find(variant => variant.id === variant_id);

      this.product.options_with_values.forEach((value, index) =>
        this.variant_options[value.name].selected = variant.options[index]
      );

      this.updateVariantSelector();
    }

    /**
     * Find the possible variants meeting the selected options and
     * call methods to update the variant selector appropriately
     * @fires VariantSelectorEngine#VariantSelector:selectionUpdated
     */
    updateVariantSelector() {
      // Find the variant that matches the currently selected set of options
      const possible_variants = this.product.variants.filter(variant =>
        Object.keys(this.variant_options).every(currentValue =>
          // If there is no value selected for an option, allow all variants with the option
          this.variant_options[currentValue].selected === undefined ||
          variant[this.variant_options[currentValue].option_index] === this.variant_options[currentValue].selected
        )
      );

      // Check that all options have something selected
      const selection_complete = Object.keys(this.variant_options).every(option =>
        !!this.variant_options[option].selected
      );

      // Filter down variants so each option value can get a list of elements associated to it
      let filter_down_variants = this.product.variants || [];
      Object.keys(this.variant_options).forEach(option => {
        Object.keys(this.variant_options[option].values).forEach(value_key => {
          var value = this.variant_options[option].values[value_key];

          if (filter_down_variants.length !== 0) {
            value.associated_variants = filter_down_variants.filter(variant => variant[this.variant_options[option].option_index] === value.value)
          } else {
            value.associated_variants = [];
          }
        });

        // Before moving to the next option, filter down variants by the currently selected value for the option
        filter_down_variants = filter_down_variants.filter(variant => variant[this.variant_options[option].option_index] === this.variant_options[option].selected);
      });

      // Notify all listeners of the selection update
      /**
       * Selection update, a trigger attempted to
       * change the selected options
       *
       * @event VariantSelectorEngine#VariantSelector:selectionUpdated
       * @property {Object[]} possible_variants - A list of possibly selected variants. This could be 0, 1, or many variants.
       * @property {boolean} selection_complete - Whether all options were selected
       *
       * See the selection_complete, selection_illegal, and selection_incomplete events for more information on these cases.
       * @example
       * // Do something when the variant selector is updated. See VariantSelector:selectionUpdated
       * // for why the returned variants can be a variable number (not just 1).
       * $variantSelector.on('VariantSelector:selectionUpdated', (event, variants, complete) =>
       *     console.log('Possible number of variants that can be selected:', variants.length)
       * );
       */
      this.$event_root.trigger('VariantSelector:selectionUpdated', [possible_variants, selection_complete]);

      if (possible_variants.length === 0) {
        this.selectionIllegal();
      } else if (possible_variants.length === 1 && selection_complete) {
        this.selectionComplete(possible_variants[0]);
      } else {
        this.selectionIncomplete(possible_variants);
      }
    }

    /**
     * Perform events when one valid variant was detected
     *
     * @param {Object} variant - Selected variant
     * @fires VariantSelectorEngine#VariantSelector:selectionComplete
     */
    selectionComplete(variant) {
      /**
       * A selection was triggered, all options were selected, and
       * only one variant could be selected.
       * The selected options correspond to a single variant.
       * The "Happy Path" scenario for variant selection.
       *
       * @event VariantSelectorEngine#VariantSelector:selectionComplete
       * @property {Object} variant - The selected variant
       * @example
       * // Do something when a single variant has been selected
       * $variantSelector.on('VariantSelector:selectionComplete', (event, variant) =>
       *     $atcButton.prop('disabled', !variant.available)
       * );
       *
       * // Do something when not all options have been selected
       * $variantSelector.on('VariantSelector:selectionComplete', (event, variant) =>
       *     // Remind the user to select a color if none were selected
       *     if (variant_selector.variant_options['color'].selected) {
       *         $product_message.empty();
       *     } else {
       *         $product_message.html('Please select a color');
       *     }
       * );
       */
      this.$event_root.trigger('VariantSelector:selectionComplete', variant);
    }

    /**
     * Perform events when no variant was found
     *
     * @fires VariantSelectorEngine#VariantSelector:selectionIllegal
     */
    selectionIllegal() {
      /**
       * A selection was triggered and no variants could be selected.
       * This could be a case where, for example, the selected color is
       * 'green' and size is 'small,' but no variant exists that is green
       * and small.
       *
       * @event VariantSelectorEngine#VariantSelector:selectionIllegal
       */
      this.$event_root.trigger('VariantSelector:selectionIllegal');
    }

    /**
     * Peform events when multiple variants meet the selection criteria
     *
     * @param {Object[]} possible_variants - List of valid variants for the current selection
     * @fires VariantSelectorEngine#VariantSelector:selectionIncomplete
     */
    selectionIncomplete(possible_variants) {
      /**
       * A selection was triggered and multiple variants meet the selection criteria.
       * This would occur in scenarios where, for example, color is 'green' but no size
       * is selected (ie it is undefined). Therefore all variants that are 'green' will
       * be returned.
       *
       * @event VariantSelectorEngine#VariantSelector:selectionIncomplete
       * @property {Object[]} possible_variants - A list of possibly selected variants
      */
      this.$event_root.trigger('VariantSelector:selectionIncomplete', possible_variants);
    }
  }

  /**
   * A class to hold a product's option and associated values
   */
  class VariantOption {

    /**
     * @constructs VariantOption
     * @param {Object} option - The option encapsulated by this class
     * @param {string} option.name - The name of the option
     * @param {string} option.position - The 1 indexed position of the option
     * @param {string[]} option.values - The list of values for this option
     * @param {jQuery} $event_root - The trigger origin for events
     */
    constructor(option, $event_root) {
      this.name = option.name;
      this.option_index = 'option' + option.position;
      this.$event_root = $event_root;

      this.values = option.values.reduce((acc, cur) => {
        acc[cur] = new VariantOptionElement(cur, this.name, this.$event_root);
        return acc;
      }, {});

      // Define event names
      this.event_names = {
        selected: 'VariantSelector:selected:' + this.name
      }
    }

    /**
     * @returns {string} The selected value for this option, can be undefined for no selection
     */
    get selected() {
      if (this._selected) {
        return this._selected.value;
      } else {
        return undefined;
      }
    }

    /**
     * Set the selected value for this option, pass a falsy value to
     * unselect the value for this option
     *
     * @param {string} value - Selected value
     * @fires VariantOption#VariantSelector:selected
     */
    set selected(value) {
      if (this._selected) {
        this._selected.deselect();
      }

      if (value) {
        this._selected = this.values[value];
        this._selected.select();
      } else {
        this._selected = undefined;
      }

      /**
       * The selected value for this option has been updated.
       * The name of the event is 'VariantSelector:selected:OPTION_NAME', where
       * 'OPTION_NAME' is the option to listen to.
       * @event VariantOption#VariantSelector:selected
       * @property {string} value - The newly selected value
       * @example
       * // Perform an update when a specific color option is updated
       * $variantSelector.on('VariantSelector:selected:color', (event, value) => $color_message.html('Selected Color: ' + value));
       */
      this.$event_root.trigger(this.event_names.selected, value);
    }
  }

  /**
   * A class to hold a value for an option
   */
  class VariantOptionElement {

    /**
     * @constructs VariantOptionElement
     * @param {string} value - Value name of this value
     * @param {jQuery} $event_root - Origin element for triggering events
     */
    constructor(value, option_name, $event_root) {
      this.value = value;
      this.$event_root = $event_root;

      this._associated_variants = [];

      let event_suffix = `:${option_name}:${value}`;

      this.event_names = {
        selected: 'VariantSelector:selected' + event_suffix,
        deselect: 'VariantSelector:deselect' + event_suffix,
        activated: 'VariantSelector:activated'+ event_suffix,
        deactivated: 'VariantSelector:deactivated' + event_suffix,
        variants_updated: 'VariantSelector:variantsUpdated' + event_suffix
      }
    }

    /**
     * Associate a list of variants for this value of an option
     * If the list is empty then deactivate the value
     *
     * @param {Variant[]} variants - A list of possibly valid variants
     * @fires VariantOptionElement#VariantSelector:variantsUpdated
     */
    set associated_variants(variants) {
      if (!variants || variants.length === 0) {
        this.deactivate();
      } else {
        this.activate();
      }

      this._associated_variants = variants || [];

      /**
       * A list of variants has been associated to this value.
       * The name of the event is 'ariantSelector:variantsUpdated:OPTION_NAME:OPTION_VALUE', where
       * 'OPTION_NAME' is the option's name and 'OPTION_VALUE' is the respective value to listen to.
       * @event VariantOptionElement#VariantSelector:variantsUpdated
       * @property {Variant[]} variants - Variants that could be selected
       * @example
       * // An example where we use variantsUpdated to set stock values for option selectors
       * // to for example show them in a tooltip
       * $('product__selector-size').each((index, element) => {
       *     let $element = $(element);
       *     $variantSelector.on('VariantSelector:variantsUpdated:size:' + element.value, (event, variants) => {
       *         // Variants.length should be 0 or 1 since in this example 'size'
       *         // is the last option
       *         if (variants.length > 0) {
       *             $element.data('stock', variants[0].inventory_quantity);
       *         }
       *     });
       * });
       */
      this.$event_root.trigger(this.event_names.variants_updated, variants);
    }

    get associated_variants() {
      return this._associated_variants;
    }

    /**
     * Notify listeners that this value is no longer selected
     * @fires VariantOptionElement#VariantSelector:deselect
     */
    deselect() {
      /**
       * This value has been deselected.
       * The name of the event is 'VariantSelector:deselect:OPTION_NAME:OPTION_VALUE', where
       * 'OPTION_NAME' is the option's name and 'OPTION_VALUE' is the respective value to listen to.
       * @event VariantOptionElement#VariantSelector:deselect
       */
      this.$event_root.trigger(this.event_names.deselect);
    }

    /**
     * Notify listeners that this value has been selected
     * @fires VariantOptionElement#selected
     */
    select() {
      /**
       * This value has been selected
       * The name of the event is 'VariantSelector:selected:OPTION_NAME:OPTION_VALUE', where
       * 'OPTION_NAME' is the option's name and 'OPTION_VALUE' is the respective value to listen to.
       *
       * @event VariantOptionElement#VariantSelector:selected
       * @example
       * // Show and hide an element when green selected
       * $variantSelector.on('VariantSelector:selected:color:green', () =>
       *     $green_badge.show()
       * );
       * $variantSelector.on('VariantSelector:deselect:color:green', () =>
       *     $green_badge.hide()
       * );
       */
      this.$event_root.trigger(this.event_names.selected);
    }

    /**
     * Notify listeners that this value has been deactivated
     * since there are no possible variants that could be selected
     * @fires VariantOptionElement#VariantSelector:deactivated
     */
    deactivate() {
      /**
       * This value cannot be used to select variants because
       * none exist.
       * The name of the event is 'VariantSelector:deactivated:OPTION_NAME:OPTION_VALUE', where
       * 'OPTION_NAME' is the option's name and 'OPTION_VALUE' is the respective value to listen to.
       *
       * @event VariantOptionElement#VariantSelector:deactivated
       */
      this.$event_root.trigger(this.event_names.deactivated);
    }

    /**
     * Notify listeners that this value has been activated
     * and variants can be selected for
     * @fires VariantOptionElement#VariantSelector:activated
     */
    activate() {
      /**
       * This value can be used to select variants.
       * The name of the event is 'variant-selector__activated:OPTION_NAME:OPTION_VALUE', where
       * 'OPTION_NAME' is the option's name and 'OPTION_VALUE' is the respective value to listen to.
       *
       * @event VariantOptionElement#VariantSelector:activated
       * @example
       * // An example where we procedurally set selectors to be enabled/disabled
       * $('product__selector').each((index, element) => {
       *     let $element = $(element);
       *     $variantSelector.on(`VariantSelector:activated:${element.getAttribute('name')}:${element.value}` () =>
       *         $element.removeClass('disabled')
       *     );
       *     $variantSelector.on(`VariantSelector:deactivated:${element.getAttribute('name')}:${element.value}`, () =>
       *         $element.addClass('disabled')
       *     );
       * });
       */
      this.$event_root.trigger(this.event_names.activated);
    }
  }

  theme.VariantSelector = VariantSelector;

  // Initialize variant selectors on the page.
  $(() => {
    theme.product_vs = $('.js-product-container').get().reduce((acc, element) => {
      let $element = $(element);
      acc[$element.data('product-handle')] = new VariantSelector($element);

      return acc;
    }, {});
  });

})(window.theme = window.theme || {}, jQuery);
