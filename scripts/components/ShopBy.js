import debounce from 'lodash/debounce';

export default {
  name: 'ShopBy',
  props: {
  },
  data() {
    return {
      leftPaddle: null,
      rightPaddle: null,
      menuPosition: null,
      itemSize: null,
      paddleSize: null,
      menuWrapperSize: null,
      menuContainerSize: null,
    };
  },
  computed: {
    containerMenu() {
      return this.$refs.shopBy;
    },
    totalItems() {
      return this.$refs.shopByLinks.children;
    },
    menuWrapper() {
      return this.$refs.shopByLinks;
    },
  },
  methods: {
    getMenuPosition() {
      return this.containerMenu.scrollLeft;
    },
    getMenuPadding() {
      const menuPaddingLeft = parseInt(window.getComputedStyle(this.containerMenu).paddingLeft, 10);
      const menuPaddingTotal = parseInt(menuPaddingLeft * 2, 10);
      return menuPaddingTotal;
    },
    getItemSize() {
      const item = this.totalItems[0];
      const marginRight = parseInt(window.getComputedStyle(item).marginRight, 10);
      return this.getPaddleSize() + marginRight;
    },
    getPaddleSize() {
      return parseInt(this.getMenuContainerSize() / this.totalItems.length, 10);
    },
    getMenuWrapperSize() {
      return this.menuWrapper.offsetWidth;
    },
    getMenuContainerSize() {
      return this.containerMenu.offsetWidth;
    },
    // controls menu scrolling to show/hide arrows
    showControls: debounce(function () {
      // get how much have we scrolled so far
      const menuLeft = this.getMenuPosition();
      // Get visible container position
      const viewport = this.menuContainerSize;
      const menuWidth = this.menuWrapperSize + this.menuPadding;
      const menuRemaining = menuWidth - (viewport + menuLeft);

      // show & hide the paddles
      // depending on scroll position
      if (menuWidth <= viewport) {
        // don't show either paddle
        this.leftPaddle.setAttribute('disabled', true);
        this.rightPaddle.setAttribute('disabled', true);
      } else {
        this.rightPaddle.removeAttribute('disabled');

        if (menuLeft >= this.paddleSize && menuRemaining > 20) {
          // show both paddles
          this.rightPaddle.removeAttribute('disabled');
          this.leftPaddle.removeAttribute('disabled');
        } else if (menuLeft < this.paddleSize) {
          // show only right paddle
          this.leftPaddle.setAttribute('disabled', true);
        } else if (menuRemaining <= this.paddleSize) {
          // show only left paddle
          if (menuWidth >= viewport && menuRemaining <= 20) {
            this.rightPaddle.setAttribute('disabled', true);
            this.leftPaddle.removeAttribute('disabled');
          }
        }
      }
    }, 100),
    setContainerDetails: debounce(function () {
      this.menuWrapperSize = this.getMenuWrapperSize();
      this.paddleSize = this.getPaddleSize();
      this.menuContainerSize = this.getMenuContainerSize();
      this.itemSize = this.getItemSize();
      this.menuPosition = this.getMenuPosition();
      this.menuPadding = this.getMenuPadding();

      if (this.menuWrapperSize <= this.menuContainerSize) {
        // don't show either paddle
        this.leftPaddle.setAttribute('disabled', true);
        this.rightPaddle.setAttribute('disabled', true);
      } else {
        this.rightPaddle.removeAttribute('disabled');
      }
    }, 500),
    initCategoryScroll() {
      // scroll to left
      this.rightPaddle.addEventListener('click', () => {
        const step = this.getMenuPosition() + this.itemSize + this.paddleSize;
        this.containerMenu.scroll({
          left: step,
          behavior: 'smooth',
        });
      });

      // scroll to right
      this.leftPaddle.addEventListener('click', () => {
        const step = this.getMenuPosition() - (this.itemSize + this.paddleSize);
        this.containerMenu.scroll({
          left: step,
          behavior: 'smooth',
        });
      });
    },
  },
  mounted() {
    this.setContainerDetails();
    window.addEventListener('resize', this.setContainerDetails);

    this.leftPaddle = this.$el.querySelector('.slider__arrow--prev.slider__arrow--shop_by');
    this.rightPaddle = this.$el.querySelector('.slider__arrow--next.slider__arrow--shop_by');
    this.initCategoryScroll();
  },
  destroyed() {
    window.removeEventListener('resize', this.setContainerDetails);
  },
};
