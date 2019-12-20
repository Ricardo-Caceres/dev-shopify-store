((theme, Vue, $) => {
  /**
   * A vue component to represent a store
   */
  Vue.component('blog-article', {
    delimiters: ['${', '}'],
    props: {
      article: {
        type: Object,
        required: true
      }
    },
    computed: {
      img: function() {
        return theme.utils.getSizedImageUrl(this.article.image, 'large_crop_center');
      },
      link: function() {
        return `/blogs/${this.article.blog.handle}/${this.article.handle}`;
      }
    },
    template: "#vue-article"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
