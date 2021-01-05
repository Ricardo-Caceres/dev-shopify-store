((theme) => {

  // This is setup as part of the theme object because it's being reused inside sticky.js

  class AnnouncementBar {

  /**
   * Creates an instance of Sticky.
   *
   * @param {HTMLElement} $elements - Announcement Bar & Related Elements
   * @constructs AnnouncementBar
   * @memberof AnnouncementBar
   */

    constructor(element) {

      if (!element) {
        return;
      }

      this.body = document.querySelector('body');
      this.main = this.body.querySelector('#MainContent');
      this.announcement = element;
      this.header = document.querySelector('.site-header');
      this.announcementBar = document.querySelector('.announcement-bar');
      this.megaMenu = document.querySelector('.js-mega-menu');
      this.close = document.querySelector('.js-close-announcement-bar');
      this.closeMobile = document.querySelector('.js-close-announcement-bar-mobile');
      this.messageLeft = [...document.querySelectorAll('.js-message-left')];
      this.messageRight = [...document.querySelectorAll('.js-message-right')];
      this.flyoutMenu = this.header.querySelector('.js-flyout-panel');
      this.announcementHeight = this.announcementBar.offsetHeight;
      this.main.style.paddingTop = this.announcementHeight + 'px';
      this.windowHeight = window.innerHeight;
      this.headerHeight = this.header.offsetHeight;

      if (window.screen.width >= 720) {
        this.megaMenu.style.top = this.headerHeight + 'px';
        this.megaMenu.style.maxHeight = (this.windowHeight - this.headerHeight) + 'px';
      }

      this.run();
    }

    // ------------------------------
    //  Methods
    // ------------------------------

    /**
     * Internal method that handles the main functionality of the Announcement object.
     *
     * @private
     * @memberof AnnouncementBar
     */

    run() {
      this.setHeightVar();
      this.handlers();
    }

    action(type, preventDisplay) {
      if (!type) {
        return console.error('Function is expecting type (SHOW or HIDE) as 2nd argument');
      }

      if (sessionStorage.getItem('announcement_bar') === 'closed') {
        return;
      }

      if (type === 'SHOW') {
        this.showElements(this.body, this.announcement, this.header);
      } else if (type === 'HIDE') {
        this.hideElements(this.body, this.announcement, this.header);
      }

      if (preventDisplay) {
        sessionStorage.setItem('announcement_bar', 'closed');
      } else {
        sessionStorage.removeItem('announcement_bar');
      }
    }

    hideAction(preventDisplay) {
      this.action('HIDE', preventDisplay);
    }

    showAction() {
      this.action('SHOW');
    }

    checkVisibility(show) {
      if (show) {
        this.showElements(this.body, this.announcement, this.header);
      } else {
        this.hideElements(this.body, this.announcement, this.header);
      }
    }

    hideElements(body) {
      body.classList.add('user-hidden-announcement');
      body.classList.remove('announcement-is-active');
      this.announcementHeight = 0;
      this.main.style.paddingTop = this.announcementHeight + 'px';
      this.headerHeight = this.header.offsetHeight;
      this.flyoutMenu.style.top = this.headerHeight + 'px';
      if (window.screen.width >= 720) {
        this.megaMenu.style.top = this.headerHeight + 'px';
      }
    }

    showElements(body) {
      body.classList.remove('user-hidden-announcement');
      body.classList.add('announcement-is-active');
      this.announcementHeight = this.announcementBar.offsetHeight;
      this.main.style.paddingTop = this.announcementHeight + 'px';
      this.headerHeight = this.header.offsetHeight;
      this.flyoutMenu.style.top = this.headerHeight + 'px';
      if (window.screen.width >= 720) {
        this.megaMenu.style.top = this.headerHeight + 'px';
      }
    }

    /**
     * Set the announcement bar height in a var to
     * be used through other features who may need it.
     *
     * @param {int} height - The height of the bar
     * @memberof AnnouncementBar
     */
    setHeightVar(height = this.announcementBar.offsetHeight) {
      this.header.style.setProperty('--notification-height', height + "px");
    }

    handlers() {
      if (this.close) {
        this.close.addEventListener('click', () => this.hideAction(true));
      }

      if (this.closeMobile) {
        this.closeMobile.addEventListener('click', () => this.hideAction(true));
      }

      if (sessionStorage.getItem('announcement_bar') === 'closed') {
        this.checkVisibility();
      } else {
        this.checkVisibility(true);
      }

      window.addEventListener('resize', () => this.setHeightVar());
    }
  }

  theme.AnnouncementBar = new AnnouncementBar(document.querySelector('.announcement-bar'));

})(window.theme = window.theme || {});
