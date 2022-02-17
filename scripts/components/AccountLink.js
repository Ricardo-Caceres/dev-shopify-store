/**
 * AccountLink component definition
 * This component renders the account link UI with content loaded through slots
 *
 * @type {object}
 */
export default {
  template: '#account-link',
  model: {
    prop: 'activeId',
  },
  props: {
    sectionId: {
      type: String,
      required: true,
    },
    activeId: {
      type: String,
    },
  },
  computed: {
    isActive() {
      return this.activeId === this.sectionId;
    },
    url() {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', this.sectionId);
      return url;
    },
  },
};
