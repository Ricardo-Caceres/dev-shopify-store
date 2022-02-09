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
        this.header = document.querySelector('.js-header');
        if (this.header) {
          this.header.classList.add('hide-announcement');
        }
        return;
      }

      this.body = document.querySelector('body');
      this.main = this.body.querySelector('#MainContent');
      this.announcement = element;
      this.announcementBar = document.querySelector('.announcement-bar');
      this.close = document.querySelector('.js-close-announcement-bar');
      this.closeMobile = document.querySelector('.js-close-announcement-bar-mobile');
      this.messageLeft = [...document.querySelectorAll('.js-message-left')];
      this.messageRight = [...document.querySelectorAll('.js-message-right')];
      this.announcementHeight = this.announcementBar.scrollHeight;
      this.header = document.querySelector('.js-header');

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
        this.showElements(this.body, this.announcement);
      } else if (type === 'HIDE') {
        this.hideElements(this.body, this.announcement);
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
        this.showElements(this.body, this.announcement);
      } else {
        this.hideElements(this.body, this.announcement);
      }
    }

    hideElements(body) {
      body.classList.add('user-hidden-announcement');
      body.classList.remove('announcement-is-active');
      this.announcementHeight = 0;
    }

    showElements(body) {
      body.classList.remove('user-hidden-announcement');
      body.classList.add('announcement-is-active');
      this.announcementHeight = this.announcementBar.scrollHeight;
    }

    /**
     * Set the announcement bar height in a var to
     * be used through other features who may need it.
     *
     * @param {int} height - The height of the bar
     * @memberof AnnouncementBar
     */
    setHeightVar(height = this.announcementBar.scrollHeight) {
      this.headerHeight = this.header.offsetHeight;
      document.body.style.setProperty('--notification-height', `${height}px`);
      document.body.style.setProperty('--from-tablet-w-site-header-bottom', `${this.headerHeight}px`);
      if (document.body.scrollTop > 0 || document.documentElement.scrollTop > 0) {
        document.body.style.setProperty('--notification-height', "0px");
      } else {
        document.body.style.setProperty('--notification-height', `${height}px`);
      };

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
      window.addEventListener('scroll', () => {
        this.setHeightVar();

        if (window.pageYOffset > this.announcementHeight) {
          this.header.classList.add('hide-announcement');
          document.body.style.setProperty('--announcement-padding', `${this.announcementHeight}px`);
        } else {
          this.header.classList.remove('hide-announcement');
          document.body.style.setProperty('--announcement-padding', "0px");
        }
      });
    }
  }

  theme.AnnouncementBar = new AnnouncementBar(document.querySelector('.announcement-bar'));

})(window.theme = window.theme || {});
