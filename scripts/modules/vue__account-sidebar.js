((theme, $) => {
  function init() {
    const vueSidebar = document.querySelector('.vue-account');

    if(!vueSidebar) {
      return;
    }

    new Vue({
      el: vueSidebar,
      name: 'account-sidebar',
      delimiters: ['${', '}'],
      data: {
        accountMenuOb: theme.account_menu,
        headerHeight: 0,
        navHeight: 0,
        currentTabTitle: '',
        banner: undefined,
        bannerClose: undefined,
      },
      computed: {
        currentTab: function () {
          return theme.account_menu.section;
        },
      },
      mounted: function () {
        this.$nextTick(function () {
          const params = theme.utils.getURLParams() || {};
          this.accountMenuOb.section = params.tab ? params.tab : 'orders';
          this.navHeight = this.$refs.sidebarMenu.scrollHeight;
          this.headerHeight = this.$refs.sidebarHeader.scrollHeight;
          this.changeNavTitle();
          this.initAnnouncementBar();
          theme.modal.constructor();
          initOrders();
        });
      },
      methods: {
        switchTab(e) {
          this.navTitle = e.target.content;
          this.accountMenuOb.section = e.target.dataset.section;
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
        },
        initAnnouncementBar() {
          this.banner = this.$refs.annoucementBar;
          this.bannerClose = this.$refs.announcementBarClose;

          if (!this.banner) {
            return;
          }

          if (sessionStorage.getItem('account_announcement') !== 'closed') {
            this.banner.classList.remove('is-hidden');
          }
        },
        closeAnnouncementBar() {
          this.banner.classList.add('is-hidden');
          sessionStorage.setItem('account_announcement', 'closed');
        },
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
