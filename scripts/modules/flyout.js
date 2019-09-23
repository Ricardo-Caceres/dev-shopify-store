/**
 * FLYOUT LIBRARY
 *
 * @description Handles flyout elements.
 * @namespace flyout
 */
((theme, $) => {

  /**
   * Class names.
   *
   * @private
   * @const
   * @type {Object}
   */
  const CLASSES = {
    noScroll: 'noscroll',
    flyoutActive: {
      left: 'flyout-active-left',
      right: 'flyout-active-right'
    },
    flyoutHidden: {
      left: 'flyout-hidden-left',
      right: 'flyout-hidden-right'
    }
  }

  /**
   * Class representing a flyout element.
   *
   * @classdesc Creates Flyout objects out of elements with the class <code>js-flyout</code> and the data attribute <code>data-flyout-id</code>, where the value is a unique id. The element can optionally have a <code>data-flyout-options</code> attribute, where the value is a JSON object that can have
   *<br><br>
   * 1) a <code>max</code> and/or <code>min</code> property with a value, indicating the maximum or minimum screensize (in pixels) on which the flyout will be enabled.
   * <br>
   * 2) a <code>direction</code> property with the value <code>left</code> or <code>right</code>, which indicates which side the flyout will display from. The default direction is <code>right</code>.
   * <br><br>
   * A Flyout object requires trigger elements to open/close the flyout, with the data attribute <code>data-flyout-open</code>, <code>data-flyout-close</code>, or <code>data-flyout-toggle</code>. The value of the data attribute must be the data-flyout-id of the flyout element being targeted
   *
   * @example
   * <div class="flyout js-flyout" data-flyout-id="my-flyout" data-flyout-options='{"direction":"right","max":500,"min":200}'>
   * This Is My Flyout
   * </div>
   * <button data-flyout-toggle="my-flyout">Toggle Flyout</button>
   *
   * @property {object} elements - Contains the flyout and its triggers
   * @property {string} id - The flyout ID
   * @property {json} options - options for the flyout
   * @property {string} [options.direction] - direction from which the flyout will appear
   * @property {string} [options.max] - max screen width at which this will be enabled
   * @property {string} [options.min] - min screen width at which this will be enabled
   * @property {string} direction - Optional direction extracted from options; default is right
   * @property {string} max - Optional max extracted from options
   * @property {string} min - Optional min extracted from options
   */

  class Flyout {

    /**
     * Creates an instance of Flyout.
     *
     * @param {jQuery} $flyout - The flyout element.
     * @constructs Flyout
     * @memberof flyout
     */
    constructor($flyout) {
      if (!$flyout) {
        console.error('Flyout.constructor: No element was passed.');
        return false;
      }

      this.elements = {
        flyout: $flyout
      }
      this.id = $flyout.data('flyout-id') || false;
      this.options = $flyout.data('flyout-options') || false;

      this.direction = this.options.direction && (this.options.direction == 'left' || this.options.direction == 'right') ? this.options.direction : 'right';

      this.max = (this.options.max && Math.floor(this.options.max) != this.options.max && !$.isNumeric(this.options.max)) || this.max < 0 ? -1 : this.options.max;
      this.min = (this.options.min && Math.floor(this.options.min) != this.options.min && !$.isNumeric(this.options.min)) || this.options.min < 0 ? -1 : this.options.min;

      this.disabled = this._isDisabled();
      this.hidden = false;

      if (this.id) {
        this._bindTriggers();
        this._addRoles()
        this._hideFlyout();
        this._run();
      }
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     *  Listens and re-checks on window resize to see if the flyout should be disabled
     *
     * @private
     * @memberof Flyout
     */
    _run() {
      $(window).resize(() => {
        this._refresh();
      });
    }

    /**
     * checks to see if flyout should be disabled, rebinds triggers, hides the flyout.
     *
     * @private
     * @memberof Flyout
     */
    _refresh() {
      this.disabled = this._isDisabled();
      this._bindTriggers();
      this._addRoles()
      this._hideFlyout();
    }

    /**
     * Checks if window size is smaller than min or larger than max.
     *
     * @private
     * @memberof Flyout
     */
    _isDisabled() {
      if (this.max == -1 || this.min == -1) {
        return true;
      }
      return this.max < $(window).width() || this.min > $(window).width();
    }

    /**
     * Adds accessibility roles to a trigger element.
     *
     * @param {jQuery} $elem - The trigger to check for accessibility roles.
     * @private
     * @memberof Flyout
     */
    _addRole($elem) {
      if ($elem.prop('tagName') != 'Button' && $elem.attr('type') != 'submit' && !$elem.attr('role') && !$elem.attr('aria-role')) {
        $elem.attr('role','button');
        $elem.attr('aria-role','button');
      }
    }

    /**
     * Adds accessibility roles to all trigger elements. Must be run after this._bindTriggers.
     *
     * @private
     * @memberof Flyout
     */
    _addRoles() {
      $([this.elements.toggle, this.elements.open, this.elements.close]).each(
        (index,element) => {
          this._addRole($(element));
        }
      )
    }

    /**
     * Internal method that binds flyout triggers, based on the flyout element's ID, and adds them to <code>flyout.elements</code>. Handles click events. Note that trigger elements which are loaded through AJAX will have to be re-bound.
     *
     * @private
     * @memberof Flyout
     */
    _bindTriggers() {
      this.elements.toggle = $.find('[data-flyout-toggle=' + this.id + ']');
      this.elements.open = $.find('[data-flyout-open=' + this.id + ']');
      this.elements.close = $.find('[data-flyout-close=' + this.id + ']');

      if (this.disabled) {
        $(this.elements.toggle).off('click.flyout');
        $(this.elements.open).off('click.flyout');
        $(this.elements.close).off('click.flyout');
        return false;
      }

      $(this.elements.toggle).off('click.flyout').on('click.flyout', (event) => {
        event.preventDefault();
        this.toggle();
      });

      $(this.elements.open).off('click.flyout').on('click.flyout', (event) => {
        event.preventDefault();
        this.open();
      });

      $(this.elements.close).off('click.flyout').on('click.flyout', (event) => {
        event.preventDefault();
        this.close();
      });
    }

    /**
     * Internal method that hides the flyout element based on the direction it will open from.
     *
     * @private
     * @memberof Flyout
     */
    _hideFlyout() {
      if (this.disabled) {
        this.elements.flyout.hide()
          .addClass(CLASSES.flyoutHidden[this.direction])
          .removeClass(CLASSES.flyoutActive[this.direction]);

        this.hidden = false;
        $('body').removeClass(CLASSES.noScroll);
        return false;
      }

      // Hide the flyout if it hasn't already been hidden.
      if (!this.hidden) {
        this.elements.flyout.addClass(CLASSES.flyoutHidden[this.direction]);
        this.hidden = true;
      }
    }

    /**
     * Opens the flyout in the specified direction. Adds the class <code>flyout-active-${direction}</code> to the flyout element, removes the class <code>flyout-hidden-${direction}</code>.
     *
     * @fires Flyout:open
     * @memberof Flyout
     */
    open() {

      /**
       * A flyout element has been opened. Event is attached to a .js-flyout element.
       *
       * @event Flyout:open
       * @memberof Flyout
       * @example
       * $(.js-flyout).on('Flyout:open', function(event) { });
       */

      $('body').addClass(CLASSES.noScroll);

      this.elements.flyout
        .show()
        .removeClass(CLASSES.flyoutHidden[this.direction])
        .addClass(CLASSES.flyoutActive[this.direction])
        .on('transitionend webkittransitionEnd otransitionEnd MStransitionEnd', function(e) {
          $(this).trigger('Flyout:open')
          $(this).off(e);
        });

      this.hidden = false;
    }

    /**
     * Closes the flyout in the opposite direction from which it opened.
     * Removes the <code>flyout-active-${direction}</code> class from the flyout element, adds the <code>flyout-hidden-${direction}</code> class.
     *
     * @fires Flyout:close
     * @memberof Flyout
     */
    close() {
      $('body').removeClass(CLASSES.noScroll);
      this.elements.flyout
        .removeClass(CLASSES.flyoutActive[this.direction])
        .addClass(CLASSES.flyoutHidden[this.direction]);

      /**
       * A flyout element has been closed. Event is attached to a .js-flyout element.
       *
       * @event Flyout:close
       * @memberof Flyout
       * @example
       * $(.js-flyout).on('Flyout:close', function(event) { });
       */

      this.elements.flyout.one('transitionend webkittransitionEnd otransitionEnd MStransitionEnd', e => {

        // checks if the element was being closed when the transition ended.
        // prevents bugs where we close and open the flyout fast, so that the transition finishes on an open flyout.
        const $target = $(e.target);
        if ($target.hasClass(CLASSES.flyoutHidden[this.direction])){
          $target
            .hide()
            .trigger('Flyout:close');
        }
      });
      this.hidden = true;

    }

    /**
     * Toggles the flyout depending on its current state.
     *
     * @memberof Flyout
     * @fires Flyout:toggle
     */
    toggle() {

      /**
       * A flyout element has been toggled. Event is attached to a .js-flyout element.
       *
       * @event Flyout:toggle
       * @memberof Flyout
       * @example
       * $(.js-flyout).on('Flyout:toggle', function(event) { });
       */

      this.elements.flyout.trigger('Flyout:toggle');

      if (!this.hidden) {
        this.close();
      }
      else {
        this.open();
      }
    }
  }

  // ------------------------------
  //  Initialization
  // ------------------------------

  theme.Flyout = Flyout;

  $('.js-flyout').each(function() {
    new theme.Flyout($(this));
  });

})(window.theme = window.theme || {}, jQuery);
