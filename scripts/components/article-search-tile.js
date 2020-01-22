((theme, Vue) => {
  /**
   * A vue component for a article search
   * result appearing in the header
   */
  Vue.component('article-search-thumbnail', {
    props: {
      hit: { type: Object, required: true }
    },
    delimiters: ['${', '}'],
    computed: {
      thumbnail_image() {
        if (!this.hit.image) {
          return theme.assets.product_placeholder_image;
        }
        return theme.utils.getSizedImageUrl(this.hit.image, '122x122_crop_center');
      },
      snippet() {
        return this.hit.body_html_safe.trim().substring(0, 75);
      }
    },
    template: "#vue-article-search-thumbnail"
  });
})((window.theme = window.theme || {}), window.Vue);
