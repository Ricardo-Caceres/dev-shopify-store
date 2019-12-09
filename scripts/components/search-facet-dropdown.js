((theme, Vue) => {
  Vue.component('search-facet-dropdown', {
    props: {
      facet: { type: Object, required: true }
    },
    data() {
      return {
        facet_expanded: false,
        refinements: []
      };
    },
    computed: {},
    methods: {
      toggleDropdown() {
        this.facet_expanded = !this.facet_expanded;
      }
    },
    template: '#vue-search-facet-dropdown'
  });
})((window.theme = window.theme || {}), window.Vue);
