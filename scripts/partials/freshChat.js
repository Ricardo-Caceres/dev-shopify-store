(() => {
  /**
   * Add Freshchat widet
   */
  function initFreshChat() {
    // eslint-disable-next-line func-names
    (function (d, w, c) {
      if (!d.getElementById('spd-busns-spt')) {
        const n = d.getElementsByTagName('script')[0]; const
          // eslint-disable-next-line no-multi-assign, func-names
          s = d.createElement('script'); let loaded = false; s.id = 'spd-busns-spt'; s.async = 'async'; s.setAttribute('data-self-init', 'false'); s.setAttribute('data-init-type', 'opt'); s.src = 'https://cdn.freshbots.ai/assets/share/js/freshbots.min.js'; s.setAttribute('data-client', '05464b935f5b6190ac4e7d6ecf95a5067fb5ea82'); s.setAttribute('data-bot-hash', '1c48accb8d6f992aebdd299b81a05876e6a6e8d4'); s.setAttribute('data-env', 'prod'); s.setAttribute('data-region', 'us'); if (c) { s.onreadystatechange = s.onload = function () { if (!loaded) { c(); } loaded = true; }; } n.parentNode.insertBefore(s, n);
      }
    // eslint-disable-next-line max-len, no-undef, no-unused-vars
    }(document, window, () => { Freshbots.initiateWidget({ autoInitChat: false, getClientParams() { } }, (successResponse) => { }, (errorResponse) => { }); }));
  }

  // eslint-disable-next-line no-unused-expressions
  const initialize = (i, t) => { let e; i.getElementById(t) ? initFreshChat() : ((e = i.createElement('script')).id = t, e.async = !0, e.src = 'https://wchat.freshchat.com/js/widget.js', e.onload = initFreshChat, i.head.appendChild(e)); };
  /**
   * Initiate freshchat call
   */
  function initiateCall() { initialize(document, 'freshchat-js-sdk'); }window.addEventListener ? window.addEventListener('load', initiateCall, !1) : window.attachEvent('load', initiateCall, !1);
})();
