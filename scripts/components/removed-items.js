((theme, Vue) => {
  /**
   * A vue component to remove out of stock items when changing zip
   */
  Vue.component('removed-items', {
    props: {
      cartFlyout: { type: Object, required: true },
      oosItems: { type: Array, required: true },
    },
    data() {
      return {
      }
    },
    computed: {
      isFlyoutOpen() {
        return this.cartFlyout.open;
      },
      isMessagingVisible() {
        return (this.isFlyoutOpen && this.oosItems.length);
      }
    },
    template: "#vue-removed-items"
  });
})((window.theme = window.theme || {}), window.Vue);
