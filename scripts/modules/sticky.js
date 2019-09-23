
/**
 * STICKY LIBRARY
 *
 * @description Handles sticky elements.
 * @namespace sticky
 */

((theme, $) => {

  /**
   * Class representing the sticky object.
   *
   * @classdesc The Sticky class is used to create sticky objects out of elements with the class <code>js-sticky</code>. The <code>js-stuck</code> class is added once the element reaches the top of the document on scroll.
   * <br><br>
   * Breakpoints may be passed optionally as the data-sticky attribute, in json format
   * <br><br>
   * @example <div class="js-sticky"></div>
   * @example <div class="js-sticky" data-sticky='{"min":"768"}'></div>
   * @example <div class="js-sticky" data-sticky='{"min":"425","max":"768"}'></div>
   *
   * @property {object} [options] - Optional breakpoints
   * @property {integer} [options.max] - Disable sticky at screen sizes larger than this breakpoint; extracted from options
   * @property {integer} [options.min] - Disable sticky at screen sizes smaller than this breakpoint; extracted from options
   * @property {jQuery} $sticky - The sticky element
   * @property {boolean} disabled - Indicates if the sticky is disabled based on breakpoints
   * @property {integer} offset - Distance from the top of the element to the top of the document. Minimum 0.
   * @property {boolean} stuck - Indicates if the sticky is stuck
  */
  class Sticky {
    /**
     * Creates an instance of Sticky.
     *
     * @param {jQuery} $element - The sticky element
     * @constructs Sticky
     * @memberof Sticky
     */
    constructor($element) {

      if (!$element) {
        console.error('Sticky.constructor: No element was passed.');
        return false;
      }

      this.$sticky = $element;
      this.options = $element.data('sticky') || {};
      this.max = (this.options.hasOwnProperty('max') && Math.floor(this.options.max) != this.options.max && !$.isNumeric(this.options.max)) || this.max < 0 ? -1 : this.options.max;
      this.min = (this.options.hasOwnProperty('min') && Math.floor(this.options.min) != this.options.min && !$.isNumeric(this.options.min)) || this.options.min < 0 ? -1 : this.options.min;
      this.disabled = this._isDisabled();
      this.offset = Math.max($element.offset().top, 0);
      this.stuck = false;

      this._run();
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Internal method that handles the main functionality of the sticky object. Calls the <code>update()</code> on document scroll and <code>refresh()</code> on window resize.
     *
     * @private
     * @memberof Sticky
     */
    _run() {
      this.update();

      $(document).scroll($.throttle(250, () => {
        this.update();
      }));

      $(window).resize($.throttle(250, () => {
        this.refresh();
      }));
    }

    /**
     * Internal method that checks if the sticky is disabled based on breakpoints passed as options.
     *
     * @private
     * @memberof Sticky
     */
    _isDisabled() {
      if (this.max == -1 || this.min == -1) {
        return true;
      }
      return this.max < $(window).width() || this.min > $(window).width();
    }

    /**
     * Checks if the sticky element is disabled, then sticks or unsticks the element according to the offset.
     *
     * @memberof Sticky
     */
    update() {
      if (this.disabled) {
        return false;
      }
      $(document).scrollTop() > this.offset ? this.stick() : this.unstick();
    }

    /**
     * Calculates the offset of the sticky element from the top of the document and calls the update function if the element is not disabled.
     *
     * @memberof Sticky
     */
    refresh() {
      this.offset = Math.max(this.$sticky.offset().top, 0);
      this.disabled = this._isDisabled();
      if (this.disabled) {
        this.update();
      }
    }

    /**
     * Sticks the sticky element.
     *
     * @fires Sticky:stick
     * @memberof Sticky
     */
    stick() {
      /**
       * Adds the class <code>js-stuck</code> class to the sticky element.
       *
       * @event Sticky:stick
       * @memberof Sticky
       */
      this.stuck = true;
      this.$sticky.addClass('js-stuck').trigger('Sticky:stick');
    }

    /**
     * Unsticks the sticky element.
     *
     * @fires Sticky:unstick
     * @memberof Sticky
     */
    unstick() {
      /**
       * Removes the class <code>js-stuck</code> from the sticky element.
       *
       * @event Sticky:unstick
       * @memberof Sticky
       */
      this.stuck = false;
      this.$sticky.removeClass('js-stuck').trigger('Sticky:unstick');
    }
  }

  // ------------------------------
  //  Initiallization
  // ------------------------------

  theme.Sticky = Sticky;

  $('.js-sticky').each(function () {
    new theme.Sticky($(this));
  });

})(window.theme = window.theme || {}, jQuery);
