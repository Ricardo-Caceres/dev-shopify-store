/**
 * MODAL LIBRARY
 *
 * @description Handles the display of modal throughout the site
 * @namespace modal
 * @comments Doesn't support multiple modals at once
 *
 */
((theme, $) => {
  /**
   * Default settings
   * @private
   * @const
   * @type {Object}
   */
  const DEFAULTS = $.extend({
    closeOnEscape: true,
    closeOnOverlayClick: true,
    overlay: $('<div>'),
    hideOverlayOnClose: true,
    trapTabKey: true,
    focusOnOpen: true
  }, theme.MODAL_DEFAULTS);

  /**
   * States of the modal
   * @private
   * @const
   * @enum {String}
   */
  const STATES = Object.freeze({
    CLOSED: 'closed',
    OPENED: 'opened'
  });

  /**
   * Class representing a modal element
   *  @example
   * <div class="modal-content" id="my-signup-modal">
   *   Sign Up Here!
   * </div>
   * <button class="js-open-modal" data-modal-target="#my-signup-modal" >Sign Up</button>

   * @class
   * @classdesc Creates Modal objects from elements with the class <code>modal-content</code>, which should also have a unique ID or class attribute.
   * The element can optionally have the attribute <code>data-modal-options</code> where the value is a JSON object with custom options to override default modal options. ModalEngine will also add a <code>data-modal-index</code> attribute on the element when it's opened by the trigger element - this should not be used to manipulate the modal programmatically.
   * <br><br>
   * The Modal object can also have a trigger element to open the modal, with the class <code>js-open-modal</code>. It requires either the attribute <code>data-modal-target</code>, where the value is the ID/class we defined on the modal element, or an <code>href</code> where the value is the ID of the element.
   * <br> <br>
   * The Modal object will also need a way to close the modal. By default, clicking the overlay or pressing the Escape key will close all open modals. A trigger element can also be used, with the class <code>js-close-modal</code>. No data-modal-target is necessary, but the element must be a child of the modal-content element it's closing.
   *
   *
   * @property {object} settings - Options for this modal. Set by, in descending order of precedence:
   * 1. options specified in the "data-modal-options" attribute of the modal markup element
   * 2. options specified in the second argument passed into the constructor for this modal
   * 3. Default options
   * @property {Boolean} [settings.closeOnEscape=true] - If true, pressing the Escape key will close the modal.
   * @property {Boolean} [settings.closeOnOverlayClick=true] - If true, clicking the overlay will close the modal.
   * @property {jQuery} [settings.overlay=$('<div>') appended to body] - An element to be used as the overlay. If using a custom overlay (not the default), it must be appended to the body for the overlay + modal to show properly. Will have the class <code>modal-overlay</code> added to it, as well as <code>show</code> or <code>hide</code> classes at different times.
   * @property {Boolean} [settings.trapTabKey=true] - if true, the user will not be able to switch focus to elements on the rest of the page by using the Tab key.
   * @property {Boolean} [settings.focusOnOpen=true] - if true, the focus will switch to the first focusable element in the modal when the modal opens. Note that for long modals this might be undesirable.
   * @property {Boolean} [settings.hideOverlayOnClose=true] - if true, closing the modal will also close the overlay.
   * @property {string} state - The current open-closed state of this modal. "closed" or "opened"
   * @property {jQuery} $overlay - overlay element extracted from options; default is a <code>div</code> appended to the body.
   */

  class Modal {
    /**
     * Creates an instance of Modal.
     *
     * @param {jQuery} [modal] - A jQuery DOM element containing content of the modal.
     * @param {object} [options] - An object containing the default behaviour
     */
    constructor($modal, options) {
      this.$modal = $modal;

      /*
       * The options have an order of precedence:
       *   1. options set as an attribute of the modal element in markup as 'data-modal-options'
       *   2. options passed through Javascript function invocation
       *   3. Default options, defined above in DEFAULTS ^
       */

      var data_options = $modal.data('modal-options');
      var modalOptions = data_options ? data_options : {};

      this.settings = $.extend({}, DEFAULTS, options, modalOptions);

      this.state = STATES.CLOSED;
      this.$overlay = this.settings.overlay;

      var focusableElementsString = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';
      var $focusableElements = this.$modal.find(focusableElementsString)

      this.$firstFocusableElement = $focusableElements.first()
      this.$lastFocusableElement = $focusableElements.last()



      // Add state and modal marking
      this.$modal
        .addClass(`modal-content is-${this.state}`);

      // Add accessibility roles
      if (!this.$modal.attr('role') && !this.$modal.attr('aria-role')){
        this.$modal.attr('role','dialog');
        this.$modal.attr('aria-role','dialog');
      }

      // Add aria-modal attribute if not present
      if (!this.$modal.attr('aria-modal')){
        this.$modal.attr('aria-modal', true)
      }

      // Create the overlay
      this.$overlay
        .addClass('modal-overlay')
        .hide()
        .append(this.$modal)
        .on('click', (e) => {
          if (e.target == e.currentTarget) {
            if (this.settings.closeOnOverlayClick) {
              this.close();
            }
          }
        });

      // Add event listener for .js-close-modal
      this.$modal.find('.js-close-modal')
        .on('click', (e) => {
          e.preventDefault();
          this.close();
        })

      // Handle the ESC closing and Tab trapping of the modal
      $(document).on('keydown.modal', (e) => {
        if (this.settings.closeOnEscape && this.state === STATES.OPENED && e.keyCode === 27) {
          this.close();
        }
        if (this.settings.trapTabKey && this.state === STATES.OPENED && e.keyCode === 9){
          this._handleTabKey(e)
        }
      });
    }

    /**
     * Handles Tab key presses when the modal is open and focus is on elements in the modal.
     * It ensures that users can't tab to elements on the rest of the page.
     * @param {object} e - event object from the keydown.modal listener set in the Modal constructor
     * @private
     * @memberof Modal
     */
    _handleTabKey(e) {
      // if it's shift + tab and they're on the first focusable element, we should loop around to the last focusable element
      if (e.shiftKey) {
        if (this.$firstFocusableElement.is(":focus")) {
          e.preventDefault();
          this.$lastFocusableElement.focus();
        }
      // otherwise if they're on the last focusable element and press tab, we should loop around to the first.
      } else {
        if (this.$lastFocusableElement.is(":focus")) {
          e.preventDefault();
          this.$firstFocusableElement.focus();
        }
      }
    }

    /**
     * Opens a modal window
     * @public
     */
    open() {
      if (this.state !== STATES.OPENED) {
        this.$overlay
          .removeClass('hidden')
          .show();
        this.$modal
          .removeClass(`is-${this.state}`)
          .addClass(`is-${this.state = STATES.OPENED}`)
          .show();

        if (this.settings.focusOnOpen){
          // stores reference to element that was focused before modal opened, so we can return to it when modal closes
          this.$focusedElementBeforeModal = $(':focus')
          this.$firstFocusableElement.focus();
        }

        $('body').addClass('noscroll');
      }
    }

    /**
     * Closes a modal window and returns focus to element that was focused before modal opened
     * @public
     */

    close() {
      if (this.state !== STATES.CLOSED) {
        if (this.settings.hideOverlayOnClose) {
          this.$overlay
            .addClass('hidden')
            .off('animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd')
            .on("animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd", function(e) {
              $(this).hide();
              $(this).off(e);
            });
        }
        this.$modal
          .removeClass('is-' + this.state)
          .addClass('is-'+ (this.state = STATES.CLOSED))
          .off('animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd')
          .on("animationend webkitAnimationEnd oAnimationEnd MSAnimationEnd", function(e) {
            $(this).hide();
            $(this).off(e);
          });

          $('body').removeClass('noscroll');
          if (this.settings.focusOnOpen){
            //returns focus to element that was focused before modal opened
            this.$focusedElementBeforeModal.focus()
          }
      }
    }
  }
  /**
   *
   * @class
   * @classdesc Creates a ModalEngine. This is the object that manages all modals on a page - a singleton, run on pageload and assigned to theme.modal.
   * To show and hide a modal programmatically, use the public ModalEngine method <code>createModal</code>, retain a reference to the Modal object returned, and use the methods <code>open</code> and <code>close</code> of that object.
   *
   * @example
   * var $thanksModal = $('#thanks-modal')
   * var thanksModal = theme.modal.createModal($thanksModal);

   * $('.cart-form').onSubmit(function(){
   *   thanksModal.open()
   * })
   *
   */

  class ModalEngine {
    constructor() {
      this.current;
      this.modals = [];
      this.$overlay = $('<div>').appendTo(document.body);

      this.modalOptions = {
        overlay: this.$overlay,
      };

      // Hide the modals on page load
      $('.modal-content').hide();

      // Add event handle and accessibility roles for all the open modal triggers
      $.each($('.js-open-modal'), (i, elem) => {
        this.addTrigger($(elem));
        this.addRoles($(elem))
      });

      // Add accessibility roles for all the close modal triggers
      $.each($('.js-close-modal'), (i, elem)=>{
        this.addRoles($(elem))
      })
    }

    showModal(index) {
      if (this.current && this.current.state == STATES.OPENED)
        this.current.close();

      if (this.current = this.getModal(index))
        this.current.open();
    }

    hideModal() {
      // Wrapped in try catch in case the current modal isn't set
      try {
        this.current.close();
      } catch(err) {
        console.log("ModalEngine::this.current is not defined", err);
      }

      this.current = null;
    }

    /**
     * Create modal object from a DOM element. This is the method that should be used when creating a modal programmatically, e.g. without a trigger.
     *
     * @param {jQuery} $content - The element that constitutes the modal.
     * @param {object} options - Custom options for the modal. May be overridden by specific options set on the DOM element - for option values and precedence, see docs for the Modal class.
     * @returns {Modal}
     */
    createModal($content, options) {
      var modal = new Modal($content, options);
      return modal;
    }

    /**
     * Lazy loads the target modal, based on an index.
     *
     * @param {string} index - The reference to the modal in the array of modals
     *
     * @returns {Modal}
     * @private
     * @memberOf Modal
     */
    getModal(index) {
      if (!this.modals[index]) {
        // the element should already have a data-modal-index corresponding to the index passed to getModal.
        var $content = $('[data-modal-index='+ index +']');
        // If the target can't be found, return
        if (!$content.length)
          return false;
        // create the modal at the index in the modals array
        this.modals[index] = this.createModal($content, this.modalOptions);
      }
      return this.modals[index];
    }
    /**
     * Adds accessibility roles for open and close trigger elements.
     * Runs on every <code>.js-open-modal</code> and <code>.js-close-modal</code> element
     * @param {jQuery} $elem - The trigger to check for accessibility roles
     */
    addRoles($elem) {
      if ($elem.prop('tagName') != 'button' && $elem.attr('type') != 'submit' && !$elem.attr('role') && !$elem.attr('aria-role')){
        $elem.attr('role','button');
        $elem.attr('aria-role','button');
      }
    }
    /**
     * Adds the event handling for displaying a modal.
     * Runs on every <code>.js-open-modal</code> element when page loads.
     * @param {jQuery} $elem - The trigger that opens the modal
     */
    addTrigger($elem) {
      $elem.on('click', (e) => {
        e.preventDefault();
        var $trigger = $(e.currentTarget);

        var target_selector = $trigger.data('modal-target') || $trigger.attr('href');

        var $target = $(target_selector).first(); // In case people wanna be cute.

        if ($target.length) {
          var index = $target.data('modal-index');
          // the target should already have a data-modal-index attribute. If not, we'll add one on the end of the modals array.
          if (index == undefined){
            $target.attr('data-modal-index', (index = parseInt(this.modals.length)));
          }
          // finally show the target.
          this.showModal(index);
        } else {
          return false;
        }
      });
    }
  }

  // Global export
  theme.modal = new ModalEngine();

})(window.theme = window.theme || {}, jQuery);
