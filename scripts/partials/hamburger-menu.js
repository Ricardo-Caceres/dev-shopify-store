((theme, $) => {
  class MenuAction {
    constructor(element) {
      this.menu = element.closest('.js-menu');
    }
  }

  class Menu {
    constructor(flyout, parent) {
      this.flyout = flyout;
      this.parent = parent;
    }
    addOpenTrigger(open) {
      open.addEventListener('click', () => {
        this.flyout.classList.add('is-open');
        if (this.parent) {
          this.parent.classList.add('is-child-open');
        }
      });
    }

    addCloseTrigger(close) {
      close.addEventListener('click', () => {
        this.flyout.classList.remove('is-open');
        if (this.parent) {
          this.parent.classList.remove('is-child-open');
        }
      });
    }
  }

  class HamburgerMenu {
    constructor(container) {
      let actions = container.querySelectorAll('.js-menu-action');
      let flyouts = container.querySelectorAll('.js-menu');

      this.menus = Array.from(flyouts).map(flyout => {
        const menu = flyout.closest('.js-menu-container');
        const parent = menu.closest('.js-menu');
        menu.menu = new Menu(flyout, parent);
        return menu;
      });

      // openers.forEach(open => {
      // 	this.associateMenuTrigger(Menu.prototype.addOpenTrigger, open);
      // });

      // closers.forEach(close => {
      // 	this.associateMenuTrigger(Menu.prototype.addOpenTrigger, open);
      // });

      actions.forEach(element => {
        const menu = element.closest('.js-menu-container');

        switch(element.dataset.menuAction) {
          case 'open':
            menu.menu.addOpenTrigger(element);
            console.log('Associating open', element, 'to', menu);
            break;
          case 'close':
            menu.menu.addCloseTrigger(element);
            console.log('Associating open', element, 'to', menu);
            break;
        }
      })
      // this.open[0].addEventListener('click', () => {
      // 	this.flyout[0].classList.add('is-open');
      // });

      // if (!this.close.length) {
      // 	return;
      // }
      // this.close[0].addEventListener('click', () => {
      // 	this.flyout[0].classList.remove('is-open');
      // });
    }

    // associateMenuTrigger(bind, element) {
    // 	const menu = element.closest('js-menu-container');
    // 	bind.call(this.menus[menu], element);
    // }
  }

  $(() => {
    document.querySelectorAll('.js-main-menu').forEach(menu => theme.menu = new HamburgerMenu(menu));
  });
})(window.theme = window.theme || {}, jQuery);
