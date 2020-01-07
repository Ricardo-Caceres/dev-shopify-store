/**
 * FLYOUT LIBRARY
 *
 * @description Flyout class that creates Flyout objects out of js-flyout elements, and Flyout Manager that handles active flyouts and overlay.
 *
 */

((theme, $) => {

  /**
   * Class representing a flyout manager.
   *
   * @classdesc Creates a Flyout Manager object which keeps track of all the flyouts on a page and their states.
   * @namespace flyoutManager
   *
   * @property {Array} flyouts - Contains the flyout objects
   * @property {Array} ACTIVE_FLYOUTS - Contains any open flyouts
   * @property {HTMLElement} overlay - The overlay element, created upon class instantiation and appended to the document body
   */
  class FlyoutManager {

    /**
     * Flyout Manager get settings.
     * Creates the default settings on the class if they do not exist already.
     * @method
     * @memberof FlyoutManager
     */
    static get SETTINGS() {
      if (!this.constructor.SETTINGS) {
        this.constructor.SETTINGS = {
          closeOnEscape: true,
          closeOnOverlayClick: true
        }
      }
      return this.constructor.SETTINGS;
    }

    /**
     * Flyout Manager set settings.
     * Appends new settings or modifies existing settings.
     * @method
     * @memberof FlyoutManager
     */
    static set SETTINGS(settings) {
      if (typeof settings != 'object') {
        return false;
      }
      this.constructor.SETTINGS = $.extend(this.constructor.SETTINGS, settings);
    }

    /**
     * Flyout and overlay selectors.
     * @private
     * @method
     * @enum {String}
     * @memberof FlyoutManager
     */
    static get SELECTORS() {
      return Object.freeze({
        FLYOUT: '.js-flyout-old',
        OVERLAY: '.flyout-overlay',
        HEADER: '.js-header'
      })
    }

    /**
     * Possible states for flyout and overlay.
     * @private
     * @method
     * @enum {String}
     * @memberof FlyoutManager
     */
    static get STATES() {
      return Object.freeze({
        OPEN: 'open',
        CLOSED: 'closed'
      });
    }

    /**
     * Creates an instance of FlyoutManager.
     *
     * @constructs FlyoutManager
     * @memberof FlyoutManager
     */
    constructor() {
      this.flyouts = {};
      this.ACTIVE_FLYOUTS = [];
      this.overlay = $('<div>').appendTo(document.body).addClass('is-' + FlyoutManager.STATES.CLOSED).addClass(FlyoutManager.SELECTORS.OVERLAY.replace(/^./, ''));
      this._run();
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Internal method that runs the Flyout Manager. Instantiates all Flyout objects on a page, keeps track of active flyours, enables/disables the overlay and body scroll.
     *
     * @private
     * @memberof FlyoutManager
     */
    _run() {
      $(FlyoutManager.SELECTORS.FLYOUT).each((index, flyout) => {
        let $flyout = $(flyout);
        if (!$flyout.prop('id')) {
          return false;
        }
        this.flyouts[$flyout.prop('id')] = new theme.Flyout($flyout);
      })
      .on('flyout_open flyout_close', (event) => {
        let $flyout = $(event.target);

        if (event.type == 'flyout_open') {
          this.ACTIVE_FLYOUTS.push($flyout.prop('id'));
        } else if (event.type == 'flyout_close') {
          this.ACTIVE_FLYOUTS = $.grep(this.ACTIVE_FLYOUTS, (flyout_id) => {
            return flyout_id != $flyout.prop('id');
          });
        }

        let $overlay = this.overlay;

        if (this.ACTIVE_FLYOUTS.length > 0) {
          $overlay.removeClass('is-' + FlyoutManager.STATES.CLOSED);
          $('body').addClass('no-scroll');

          setTimeout(function () {
            $overlay.addClass('is-' + FlyoutManager.STATES.OPEN);
          }, 1);
        } else {
          $overlay.removeClass('is-' + FlyoutManager.STATES.OPEN);
          $('body').removeClass('no-scroll');

          setTimeout(function () {
            $overlay.addClass('is-' + FlyoutManager.STATES.CLOSED);
          }, 1000);
        }
      });

      this.overlay.on('click', () => {
        if (FlyoutManager.SETTINGS.closeOnOverlayClick) {
          this.closeAll();
        }
      });

      $(document).on('keyup', (e) => {
        if (FlyoutManager.SETTINGS.closeOnEscape && this.overlay.hasClass('is-' + FlyoutManager.STATES.OPEN) && e.keyCode == 27) {
          this.closeAll();
        }
      });
    }

    get SETTINGS() {
      return FlyoutManager.SETTINGS;
    }

    set SETTINGS(settings) {
      FlyoutManager.SETTINGS = settings;
    }

    open(flyout_id) {
      try {
        this.flyouts[flyout_id].open();
      } catch(err) {
        console.error('FlyoutManager.open: Flyout ID not found');
      }
    }

    close(flyout_id) {
      try {
        this.flyouts[flyout_id].close();
      } catch(err) {
        console.error('FlyoutManager.close: Flyout ID not found');
      }
    }

    closeAll() {
      this.ACTIVE_FLYOUTS.forEach((flyout_id) => {
        this.close(flyout_id);
      });
    }
  }

  /**
   * Class representing a flyout element.
   *
   * @classdesc Creates Flyout objects out of elements with the class <code>js-flyout</code> which must have an ID attribute and optionally <code>data-flyout-options</code>. If no options are passed, or if the options are invalid, the default options will be used.
   * <br><br>
   * A Flyout object requires trigger elements to open/close the flyout, with the data attributes <code>data-flyout-open</code>, <code>data-flyout-close</code>, or <code>data-flyout-toggle</code>. Trigger elements must have an ID string stored in their data attribute, matching the corresponding Flyout.
   * @namespace flyout
   *
   * @example
   * <div id="my_flyout" class="js-flyout" data-flyout-options='{"direction":"right"}'></div>
   * <div data-flyout-toggle="my_flyout"></div>
   *
   * @property {object} elements - Contains the flyout and its triggers
   * @property {string} id - The flyout ID, used to bind corresponding triggers
   * @property {json} [options] - Contains flyout options such as direction and breakpoints
   * @property {string} state - The current state of the flyout
   * @property {string} disabled - Updated on window resize, if breakpoints are specified; default is false
   * @property {string} hidden - Hides the flyout on the appropriate side of the screen upon instantiation
   */
  class Flyout {

    /**
     * Default settings for Flyout
     * @private
     * @const
     * @type {Object}
     * @memberof Flyout
     */
    static get DEFAULTS() {
      return Object.freeze({
        direction: 'right',
        transform: '100%',
        min: -1,
        max: -1
      });
    }

    /**
     * Directions of the flyout
     * @private
     * @const
     * @enum {String}
     * @memberof Flyout
     */
    static get DIRECTIONS() {
      return Object.freeze({
        LEFT: 'left',
        RIGHT: 'right'
      });
    }

    /**
     * States of the flyout
     * @private
     * @const
     * @enum {String}
     * @memberof Flyout
     */
    static get STATES() {
      return Object.freeze({
        CLOSED: 'closed',
        OPEN: 'open',
      });
    }

    /**
     * Creates an instance of Flyout.
     *
     * @param {HTMLElement} $flyout - The flyout element
     * @constructs Flyout
     * @memberof Flyout
     */
    constructor($flyout) {
      if (!$flyout) {
        console.error('Flyout.constructor: No element was passed');
        return false;
      } else if (!$flyout.attr('id')) {
        console.error('Flyout.constructor: Missing ID attribute on argument');
        return false;
      } else if (!($flyout instanceof jQuery)) {
        $flyout = $($flyout);
      }

      this.elements = { flyout: $flyout }
      this.id = $flyout.attr('id');
      this.options = $.extend({}, Flyout.DEFAULTS);
      this.state = Flyout.STATES.CLOSED;
      this.disabled = false;
      this.hidden = false;

      this._run();
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Internal method that runs all the necessary methods for a functioning Flyout
     *
     * @private
     * @memberof Flyout
     */
    _run() {
      const $window = $(window);
      this._validateOptions();
      this._isDisabled();
      this._bindTriggers();
      this._hideFlyout();
      $window.resize(() => {
        this._isDisabled();
        this._bindTriggers();

        if (this.disabled) {
          this._hideFlyout();
        }
      });
    }

    /**
     * Internal method that validates the flyout options passed on the data attribute. If no options are passed, or if options are invalid, the default options will be used.
     *
     * @private
     * @memberof Flyout
     */
    _validateOptions() {
      try {
        var options = this.elements.flyout.data('flyout-options');

        if (!options) {
          // No options specified, use default options
          return true;
        }
        else if (!(options instanceof Object)) {
          throw new TypeError('Flyout._validateOptions: Cannot parse options from \'data-flyout-options\' on element #' + this.id + '. Default options set.');
        }

        var isValidBreakpoint = function(x) {
          return !isNaN(Math.floor(x)) && x > 0;
        }

        if (options.direction == Flyout.DIRECTIONS.LEFT || options.direction == Flyout.DIRECTIONS.RIGHT) {
          this.options.direction = options.direction;
          this.options.transform = (options.direction == Flyout.DIRECTIONS.LEFT) ? '-100%' : '100%';
        }

        if (options.max && isValidBreakpoint(options.max)) {
          this.options.max = Math.floor(options.max);
        }
        if (options.min && isValidBreakpoint(options.min)) {
          this.options.min = Math.floor(options.min);
        }

        return true;
      } catch(e) {
        console.warn(e, this.options);
        return false;
      }
    }

    /**
     * Internal method that enables or disables the flyout depending on breakpoints. If no breakpoints were specified, the flyout will remain enabled.
     *
     * @private
     * @memberof Flyout
     */
    _isDisabled() {
      let window_width = $(window).width();
      this.disabled = (this.options.max > 0 && this.options.max < window_width) || (this.options.min > 0 && this.options.min > window_width);
      this.elements.flyout.trigger('flyout_' + ( this.disabled ? 'disabled' : 'enabled'));
    }

    /**
     * Internal method that binds flyout triggers based ID and adds them to <code>flyout.elements</code>. Handles click events.
     *
     * @private
     * @memberof Flyout
     */
    _bindTriggers() {
      this.elements.toggle = $('[data-flyout-toggle=' + this.id + ']');
      this.elements.open = $('[data-flyout-open=' + this.id + ']');
      this.elements.close = $('[data-flyout-close=' + this.id + ']');
      this.elements.overlay = $('[data-flyout-overlay=' + this.id + ']');

      if (this.disabled) {
        this.elements.toggle.off('click.flyout');
        this.elements.open.off('click.flyout');
        this.elements.close.off('click.flyout');
        return false;
      }

      this.elements.open.off('click.flyout').on('click.flyout', (event) => {

        //For submenus, the parent's onclick open is reopening the submenu so we check to see which flyout trigger is the actual target
        var $chain = $(event.target).parents().addBack();
        if (this.state === Flyout.STATES.OPEN || $chain.is(this.elements.close)) {
          return;
        }

        const options = this.elements.open.data('options') || {};

        if (!options.link || (options.link_bp && options.link_bp > $(window).width())) {
          event.preventDefault();
        }

        this.open();
      });

      this.elements.close.off('click.flyout').on('click.flyout', (event) => {
        const options = this.elements.open.data('options') || {};

        if (!options.link || (options.link_bp && options.link_bp > $(window).width())) {
          event.preventDefault();
        }

        this.close();
      });

      this.elements.toggle.off('click.flyout').on('click.flyout', (event) => {
        event.preventDefault();
        this.toggle();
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
        this.close();
      } else if (!this.hidden) {
        this.elements.flyout.css('transform', `translateX(${this.options.transform})`);
        this.hidden = true;
      }
    }

    /**
     * Opens the flyout in the specified direction.
     *
     * @fires flyout_open
     * @memberof Flyout
     */
    open() {
      /**
       * Adds the class <code>active</code> to the flyout element.
       *
       * @event flyout_open
       * @memberof Flyout
      */
      if (this.state !== Flyout.STATES.OPEN) {
        this.elements.flyout
          .removeClass('is-' + this.state)
          .addClass('is-' + (this.state = Flyout.STATES.OPEN))
          .trigger('flyout_open')
          .css('transform', 'translateX(0)')
        this.hidden = false;
      }
    }

    /**
     * Closes the flyout in the opposite direction from which it opened.
     *
     * @fires flyout_close
     * @memberof Flyout
     */
    close() {
      /**
         * Removes the <code>active</code> class from the flyout element.
         *
         * @event flyout_close
         * @memberof Flyout
         */
      if (this.state !== Flyout.STATES.CLOSED) {
        this.elements.flyout.css('transform', `translateX(${this.options.transform})`);
        this.elements.flyout
          .removeClass('is-' + this.state)
          .addClass('is-' + (this.state = Flyout.STATES.CLOSED))
          .trigger('flyout_close');
        this.hidden = true;
      }
    }

    /**
     * Toggles the flyout depending on its current state.
     *
     * @memberof Flyout
     */
    toggle() {
      if (this.state === Flyout.STATES.CLOSED) {
        this.open();
      } else {
        this.close();
      }
    }
  }

  // ------------------------------
  //  Initiallization
  // ------------------------------

  theme.Flyout = Flyout;
  theme.flyoutManager = new FlyoutManager();

})(window.theme = window.theme || {}, jQuery);
