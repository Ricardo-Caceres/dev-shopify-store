((theme, Vue) => {
  Vue.component('search-facet-dropdown', {
    props: {
      facet: { type: Object, required: true }
    },
    data() {
      return {
        facet_expanded: false,
        //refinements: []
      };
    },
    computed: {
      // refinements() {
      //   return facet.refinements;
      // }
    },
    created() {
      // this.refinements_store[this.facet.facet] = [];
    },
    methods: {
      toggleDropdown() {
        this.facet_expanded = !this.facet_expanded;
      }
    },
    destroyed() {
      // delete this.refinements_store[this.facet.facet];
    },
    template: '#vue-search-facet-dropdown'
  });
})((window.theme = window.theme || {}), window.Vue);
