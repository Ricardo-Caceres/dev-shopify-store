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
      this.close = document.querySelector('.js-close-announcement-bar');
      this.closeMobile = document.querySelector('.js-close-announcement-bar-mobile');
      this.messageLeft = [...document.querySelectorAll('.js-message-left')];
      this.messageRight = [...document.querySelectorAll('.js-message-right')];
      this.flyoutMenu = this.header.querySelector('.js-flyout-panel');
      this.headerHeight = this.header.offsetHeight;
      this.flyoutMenu.style.top = this.headerHeight + 'px';
      this.main.style.marginTop = this.headerHeight + 'px';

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
        sessionStorage.setItem('announcement_bar', 'closed')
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

    hideElements(body, announcement, header) {
      body.classList.add('announcement-is-hidden');
      body.classList.remove('announcement-is-active');
      announcement.classList.add('announcement-is-hidden');
      header.classList.add('announcement-is-hidden');
    }

    showElements(body, announcement, header) {
      body.classList.remove('announcement-is-hidden');
      body.classList.add('announcement-is-active');
      announcement.classList.remove('announcement-is-hidden');
      header.classList.remove('announcement-is-hidden');
    }

    handlers() {
      if (this.close) {
        this.close.addEventListener('click', () => this.hideAction(true));
      }

      if (this.closeMobile) {
        this.closeMobile.addEventListener('click', () => this.hideAction(true));
      }

      if (this.logout) {
        this.logout.addEventListener('click', () => this.hideAction(false), this.showAction());
      }

      if (sessionStorage.getItem('announcement_bar') === 'closed') {
        this.checkVisibility();
      } else {
        this.checkVisibility(true);
      }
    }
  }

  theme.AnnouncementBar = new AnnouncementBar(document.querySelector('.announcement-bar'));

  if (sessionStorage.getItem('announcement_bar') === 'closed') {
    console.log('closed');
  } else {
    console.log('open');
  }

  console.log('logged in? ' + __st.cid);

})(window.theme = window.theme || {});
