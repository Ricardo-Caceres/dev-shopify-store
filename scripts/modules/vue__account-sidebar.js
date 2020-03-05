((theme, $) => {
  function init() {
    const vueSidebar = document.querySelector('.vue-account');

    if(!vueSidebar) {
      return;
    }

    new Vue({
      el: vueSidebar,
      delimiters: ['${', '}'],
      data: {
        currentTab: '',
        headerHeight: 0,
        navHeight: 0,
        currentTabTitle: ''
      },
      computed: {
        test: function() {
          const currentEl = document.querySelector(`.account__sidebar--link[data-section="${this.currentTab}"]`);

          return 'lol';
        },
      },
      mounted: function () {
        this.$nextTick(function () {
          const params = theme.utils.getURLParams() || {};
          this.currentTab = params.tab ? params.tab : 'orders';
          this.navHeight = this.$refs.sidebarMenu.scrollHeight;
          this.headerHeight = this.$refs.sidebarHeader.scrollHeight;
          this.changeNavTitle();
          theme.modal.constructor();
        });
      },
      methods: {
        switchTab(e) {
          this.navTitle = e.target.content;
          this.currentTab = e.target.dataset.section;
          theme.utils.setURLParams({tab: this.currentTab}, {push_state: true});
          this.changeNavTitle();
        },
        openHeader() {
          this.toggler(this.$refs.sidebarHeader, this.$refs.sidebarHeaderTrigger, this.headerHeight)
        },
        openNav() {
          this.toggler(this.$refs.sidebarMenu, this.$refs.sidebarMenuTrigger, this.navHeight)
        },
        toggler(target, trigger, height) {
          if (target.classList.contains('active')) {
            target.style.height = '0px';
            target.classList.remove('active');
            trigger.classList.remove('active');
          } else {
            target.style.height = `${height}px`;
            target.classList.add('active');
            trigger.classList.add('active');
          }
        },
        changeNavTitle() {
          this.currentTabTitle = document.querySelector(`.account__sidebar--link[data-section="${this.currentTab}"]`).innerHTML;
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
