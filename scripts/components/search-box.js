((theme, Vue, $) => {
  Vue.component('search-box', {
    props: {
      search_query: { type: Object, required: true }
    },
    template: "#vue-search-box"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
