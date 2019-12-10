((theme, Vue) => {
  Vue.component('search-facet-dropdown', {
    props: {
      facet: { type: Object, required: true },
      refinements_store: { type: Object, required: true }
    },
    data() {
      return {
        facet_expanded: false,
        //refinements: []
      };
    },
    computed: {
      refinements: {
        get() {
          return this.refinements_store[this.facet.facet];
        },
        set(value) {
          this.refinements_store[this.facet.facet] = value;
        }
      }
    },
    created() {
      this.refinements_store[this.facet.facet] = [];
    },
    methods: {
      toggleDropdown() {
        this.facet_expanded = !this.facet_expanded;
      }
    },
    destroyed() {
      delete this.refinements_store[this.facet.facet];
    },
    template: '#vue-search-facet-dropdown'
  });
})((window.theme = window.theme || {}), window.Vue);
