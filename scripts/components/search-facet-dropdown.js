((theme, Vue) => {
  Vue.component('search-facet-dropdown', {
    props: {
      facet: { type: Object, required: true }
    },
    data() {
      return {
        facet_expanded: false
      };
    },
    filters: {
      capitalize: function (value) {
        if (!value) return '';

        value = value.toString();
        return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      }
    },
    computed: {
      applied_filters_count() {
        const applied_filters_count = this.facet.refinements.filter(refinement => refinement._refined).length;
        return applied_filters_count ? '(' + applied_filters_count + ')' : '';
      }
    },
    methods: {
      toggleDropdown() {
        this.facet_expanded = !this.facet_expanded;
        this.$emit('opened-filters-menu', this.facet_expanded);
      },
    },
    template: '#vue-search-facet-dropdown'
  });
})((window.theme = window.theme || {}), window.Vue);
