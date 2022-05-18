(() => {
  /**
   * Add Freshchat widet
   */
  function initFreshChat() {
    window.fcWidget.init({
      token: '5ebe9a67-d8cd-41d4-9f53-ae712de4e90d',
      host: 'https://wchat.freshchat.com',
    });
  }

  // eslint-disable-next-line no-unused-expressions
  const initialize = (i, t) => { let e; i.getElementById(t) ? initFreshChat() : ((e = i.createElement('script')).id = t, e.async = !0, e.src = 'https://wchat.freshchat.com/js/widget.js', e.onload = initFreshChat, i.head.appendChild(e)); };
  /**
   * Initiate freshchat call
   */
  function initiateCall() { initialize(document, 'freshchat-js-sdk'); }window.addEventListener ? window.addEventListener('load', initiateCall, !1) : window.attachEvent('load', initiateCall, !1);
})();
