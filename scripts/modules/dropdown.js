/**
 * DROPDOWN LIBRARY
 *
 * @description Handles all dropdown functionality.
 * @namespace theme.Dropdown
 */
((theme, $) => {
  /**
   * Default settings.
   *
   * @private
   * @const
   * @type {Object}
   */
  const DEFAULTS = {
    closeMenuOnSelect: false,
    showSelectionInLabel: true
  };

  /**
   * Class selectors.
   *
   * @private
   * @const
   * @type {Object}
   */
  const CLASSES = {
    active: 'active',
    open: 'open'
  };

  /**
   * Creates an DropdownOption object representing an option in a dropdown list.
   *
   * @classdesc will be accessed by Dropdown class constructor
   * @property {string} value - The html content of $element
   * @property {jQuery[]} elements - The DOM elements constituting the DropdownOption. Generally has only one item.
   * @property {jQuery} elements.option - The main DOM element.
   */
  class DropdownOption {
    /**
     * Creates an instance of DropdownOption.
     *
     * @param {jQuery} $element - The DOM element to initialize on.
     * @param {number} [id] - The id to add to the element.
     * @constructs DropdownOption
     * @memberof DropdownOption
     */
    constructor($element, id) {
      if (!$element) {
        return false;
      }

      this.value = $element.html();

      this.elements = {
        option: $element
      }

      // Assign a unique id to the option
      if (id) {
        this.elements.option.data('option-id', id);
      }

      // Add event listeners that calls set()
      this.elements.option.off('click.Dropdown').on('click.Dropdown', () => {
        this.set();
      });

    }

    /**
     * Is set to happen on click, triggers an event.
     *
     * @fires DropdownOption:set
     * @memberof DropdownOption
     */
    set() {
      this.elements.option.trigger('DropdownOption:set', this.value);
    }
  }

  /**
   * Class representing the dropdown.
   *
   * @classdesc makes Dropdowns. <br><br>
   * Usage: executed on a dropdown container element with the class <code>js-dropdown</code>, containing
   * <ol>
   *   <li> a label element with the class <code>js-dropdown-label</code> </li> <li> a list element with the class <code>js-dropdown-list</code>, or a  <code>ul</code> element. Must contain child elements with the class <code>js-dropdown-option</code>, or <code>li</code> elements.</li>
   *   <li>Can also contain an optional trigger element with the class <code>js-dropdown-trigger</code> which will toggle the dropdown menu open and closed- if none are found, this will default to the label element.</li>
   * </ol>
   * <br><br>
   * The <code>js-dropdown</code> container element can optionally have a data-dropdown-settings attribute in JSON format, to set behaviour for this dropdown. Consult constructor documentation for setting names and values.
   *
   * @example
   * <div class="js-dropdown">
   *   <span class="js-dropdown-label">Dropdown Title</span>
   *   <ul class="js-dropdown-list">
   *     <li class="js-dropdown-option">Option 1</li>
   *     <li class="js-dropdown-option">Option 2</li>
   *     <li class="js-dropdown-option">Option 3</li>
   *   </ul>
   * </div>
   *
   * @property {boolean} expanded - Boolean which determines whether the dropdown is open or closed.
   * @property {object} options - Keeps track of the dropdown's options, represented as DropdownOption instances.
   * @property {array} elements - An array of DOM elements that are parts of the dropdown.
   * @property {jQuery} elements.dropdown - The dropdown container DOM element
   * @property {jQuery} elements.list - The dropdown list DOM element, identified by class '.js-dropdown-list'. If none are found, it will be set to any <code>ul</code> child element of the $dropdown container element.
   * @property {jQuery} elements.label - The dropdown label DOM element, identified by class '.js-dropdown-label'.
   * @property {jQuery} [elements.trigger=elements.label] - The DOM element to trigger the menu to open or close, identified by class '.js-dropdown-trigger'. If not set,default will be the label element.
   * @property {jQuery} $selected - Holds the DOM element which displays the currently selected option.
   * @property {Option} _selected_option - Holds the DropdownOption instance corresponding to the currently selected option
   */
  class Dropdown {
    /**
     * Creates an instance of Dropdown.
     *
     * @constructs Dropdown
     * @param {jQuery} $dropdown - The dropdown container DOM element.
     * @param {object} settings - settings to be set on the dropdown. Derived from, in order of descending importance: The data-dropdown-settings attribute of the $dropdown element, the settings passed into the constructor, and the default settings.
     * @param {boolean} [settings.closeMenuOnSelect = false] - if true, menu will close when an option is chosen.
     * @param {boolean} [settings.showSelectionInLabel = true] - if true, label will change to show currently selected option.
     * @memberof Dropdown
     */
    constructor($dropdown, settings) {
      this.expanded = false;
      this._selected_option;

      let dropdownSettings = $dropdown.data('dropdown-settings');
      this.settings = $.extend({}, DEFAULTS, settings, dropdownSettings);

      this.elements = {
        dropdown: $dropdown,
        list: $dropdown.find('.js-dropdown-list').length ? $dropdown.find('.js-dropdown-list') : $dropdown.find('ul'),
        label: $dropdown.find('.js-dropdown-label'),
        trigger: $dropdown.find('.js-dropdown-trigger')
      }

      // If no trigger is specified, use the label
      if (this.elements.trigger.length === 0) {
        this.elements.trigger = this.elements.label;
      }

      this.bindOptions();

      // Trigger toggle event handler
      this.elements.trigger.off('click.Dropdown').on('click.Dropdown', () => {
        this.toggle();
      });

      // When clicking away from the dropdown, close this menu if it's expanded.
      $(document).on('click.Dropdown', (e) => {
        let $clicked_elements = $(e.target).parents().addBack();
        if (!$clicked_elements.is(this.elements.dropdown)) {
          if (this.expanded) {
            this.close();
          }
        }
      });

    }

    // ------------------------------
    //  Getters and Setters
    // ------------------------------

    /**
     * The DOM element corresponding to the currently selected dropdown option. Has a setter and a getter.
     * The setter expects a DOM element as argument, and will also set this._selected_option, add the 'active' class to the DOM element, and change the label DOM element to display the same HTML as the selected element.
     *
     * @type {jQuery}
     * @fires Dropdown:update
     * @memberof Dropdown
     */
    set $selected($option) {
      if (!$option || !$option.data('option-id')) {
        return false;
      }

      let option_id = $option.data('option-id');
      // Get the DropdownOption object in this.options with the same id
      let option = this.options[option_id];

      // update this._selected_option to that DropdownOption Object
      this._selected_option = option;

      // Updates active classes on the options
      this.elements.options.not($option).removeClass(CLASSES.active);
      option.elements.option.addClass(CLASSES.active);

      // Change label to display the clicked value
      if (this.settings.showSelectionInLabel) {
        this.elements.label.html(option.value);
      }

      // Fire an event that returns the DropdownOption object
      this.elements.dropdown.trigger('Dropdown:update', option);
    }

    /**
     * The currently selected option has changed.
     *
     * @event Dropdown:update
     */
    get $selected() {
      return this._selected_option;
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Consolidates all the list options on the dropdown, and populates this.options with DropdownOption objects.
     *
     * @memberof Dropdown
     */
    bindOptions() {
      let _ = this;
      this.options = {};
      this.elements.options = this.elements.list.find('.js-dropdown-option').length ? this.elements.list.find('.js-dropdown-option') : this.elements.list.find('li');
      this.elements.options.each((index, element) => {
        let id = theme.utils.uniqueNumber();
        this.options[id] = new DropdownOption($(element), id);
      });

      /*
       * When DropdownOption fires its DropdownOption:set event from a click on an option element, set this.$selected to that option element.
       * See also: the setter function for $selected, which will execute as a result of this.
       * If closeMenuOnSelect is true, this will also close the menu.
       */
      this.elements.options.on('DropdownOption:set', function() {
        if (_.settings.closeMenuOnSelect) {
          _.close()
        }
        if (!$(this).hasClass('js-option-disabled')) {
          _.$selected = $(this);
        }
      });
    }

    /**
     * Opens the dropdown menu.
     *
     * @fires Dropdown:open
     * @memberof Dropdown
     */
    open() {
      this.expanded = true;
      this.elements.list.slideDown();

      /**
       * The dropdown element has opened.
       *
       * @event Dropdown:open
       */
      this.elements.dropdown.addClass(CLASSES.open).trigger('Dropdown:open');
      this.elements.dropdown.find('.menu').addClass(CLASSES.open);
    }

    /**
     * Closes the dropdown menu.
     *
     * @fires Dropdown:close
     * @memberof Dropdown
     */
    close() {
      this.expanded = false;
      this.elements.list.slideUp();

      /**
       * The dropdown element has closed.
       *
       * @event Dropdown:close
       */

      this.elements.dropdown.removeClass(CLASSES.open).trigger('Dropdown:close');
      this.elements.dropdown.find('.menu').removeClass(CLASSES.open);
    }

    /**
     * Determines whether the dropdown menu should be opened or closed.
     *
     * @memberof Dropdown
     * @fires Dropdown:toggle
     */
    toggle() {
      if (this.expanded) {
        this.close();
      } else {
        this.open();
      }

      /**
       * The dropdown element has been toggled.
       *
       * @event Dropdown:toggle
       */
      this.elements.dropdown.trigger('Dropdown:toggle');
    }
  }

  // Global export.
  theme.Dropdown = Dropdown;

  // Initialize dropdowns on the page.
  $('.js-dropdown').each(function() {
    new Dropdown($(this));
  });
})(window.theme = window.theme || {}, jQuery);