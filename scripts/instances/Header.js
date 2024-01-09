/* eslint-disable no-underscore-dangle */
import '../utilities/webpack-path';
import { disableBodyScroll, clearAllBodyScrollLocks, enableBodyScroll } from 'body-scroll-lock';
import CartRepository from '../objects/Cart/Repository';
import CustomerRepository from '../objects/Customer/Repository';
import TradeAreaHeader from '../components/TradeAreaHeader';
import Toast from '../components/Toast';
import ShopBy from '../components/ShopBy';

import '../../styles/components/_header-trade.scss';

const customer = CustomerRepository.getCustomer();
const {
  cart: cartData,
  settings: { subscriptionProducts },
} = window.theme;

/**
 * Header instance options
 */
export default {
  name: 'Header',
  components: {
    'cart-flyout': () => import(/* webpackChunkName: "cartFlyout" */ '../components/CartFlyout'),
    'oos-recommendations': () => import(/* webpackChunkName: "OOSRecommendations" */ '../components/OOSRecommendations'),
    TradeAreaHeader,
    Toast,
    autocomplete: () => import(/* webpackChunkName: "autocomplete" */ '../components/Autocomplete'),
    autocompletemobile: () => import(/* webpackChunkName: "autocompletemobile" */ '../components/Autocomplete-mobile'),
    ShopBy,
  },
  data: {
    cart: CartRepository.setPartialCart(cartData),
    customer,
    isMobileNavOpen: false,
    isMegaNavOpen: false,
    currentSubmenu: null,
    isAnnouncementBarDismissed: false,
    isAccountMenuOpen: false,
    isSubscriptionClosed: false,
    isCartOpen: false,
    isOOSRecommendationsOpen: false,
  },
  computed: {
    displayCartCount() {
      return this.cart.item_count > 100 ? '+99' : this.cart.item_count;
    },
    subscriptionActive() {
      return this.customer.is_member
      || this.cart.items.some((item) => subscriptionProducts.includes(item.handle));
    },
    subscriptionServed() {
      return !this.customer.store || this.customer.store.subscription_eligible;
    },
    isUnlimitedMember() {
      return customer.is_modern_member || customer.is_legacy_member;
    },
  },
  watch: {
    isMobileNavOpen(isOpen) {
      document.body.classList.toggle('layout--no-scroll', isOpen);
    },
    isAccountMenuOpen(isShown) {
      if (this.$mq.desktop) {
        this.$refs.desktopAccountMenuDropdown.style.height = isShown
          ? `${this.$refs.desktopAccountMenuDropdown.scrollHeight}px`
          : 0;
      } else {
        this.$refs.mobileAccountMenuDropdown.style.height = isShown
          ? `${this.$refs.mobileAccountMenuDropdown.scrollHeight}px`
          : 0;
      }

      const { accountMenuList } = this.$refs;
      if (isShown) {
        disableBodyScroll(accountMenuList);
      } else {
        enableBodyScroll(accountMenuList);
      }
    },
    isAnnouncementBarDismissed(isDismissed) {
      document.body.classList.toggle('layout--dismissed-announcement-bar', isDismissed);
    },
  },
  methods: {
    toggleMobileNav(isOpen) {
      this.isMobileNavOpen = isOpen;

      if (isOpen === false) {
        this.isMegaNavOpen = false;
      }

      this.closeSubmenu();
    },
    toggleMegaNav(isOpen) {
      const onMobile = !this.$mq.desktop;

      if (isOpen !== undefined) {
        this.isMegaNavOpen = isOpen;
      } else {
        this.isMegaNavOpen = !this.isMegaNavOpen;
      }
      if (onMobile) {
        const scrollDistance = this.$refs.mainNav.scrollTop;
        this.$refs.megaNav.style.top = `${scrollDistance}px`;
      } else {
        this.$refs.megaNav.style.top = '100%';
        const megaNavEl = this.$el.querySelector('.scroll-lock');

        if (this.isMegaNavOpen) {
          megaNavEl ? disableBodyScroll(megaNavEl) : document.body.classList.add('layout--no-scroll');
        } else {
          document.body.classList.remove('layout--no-scroll');
          clearAllBodyScrollLocks();
        }
      }
    },
    closeMegaNav(e) {
      const { target } = e;
      if (this.isMegaNavOpen && !this.$refs.megaNavWrapper.contains(target)) {
        this.toggleMegaNav(false);
      }
    },
    openSubmenu(e) {
      if (!this.$mq.desktop) {
        e.preventDefault();

        const scrollDistance = this.$refs.megaNav.scrollTop;

        this.currentSubmenu = e.currentTarget.parentNode.querySelector('.mega-nav__submenu');
        this.currentSubmenu.style.top = `${scrollDistance}px`;
        this.currentSubmenu.classList.add('mega-nav__submenu--active');
      }
    },
    closeSubmenu() {
      if (this.currentSubmenu) {
        this.currentSubmenu.classList.remove('mega-nav__submenu--active');
        this.currentSubmenu = null;
      }
    },
    dismissAnnouncementBar() {
      this.isAnnouncementBarDismissed = true;

      try {
        window.sessionStorage.setItem('dismissAnnouncementBar', true);
      } catch (e) {
        window.console.warning(e);
      }
      this.isAnnouncementBarHidden = true;
    },
    toggleAccountMenu() {
      this.isAccountMenuOpen = !this.isAccountMenuOpen;
    },
    openCart(e) {
      if (!this.isCartOpen) {
        e.preventDefault();
        const cartItemsArr = [];

        if (sessionStorage.itemCategories !== undefined) {
          const categories = JSON.parse(sessionStorage.itemCategories);
          const itemCategory3 = categories.map((item) => item.item_category3);
          const itemCategory4 = categories.map((item) => item.item_category4);

          for (let i = 0; i < this.cart.items.length; i += 1) {
            const item = this.cart.items[i];
            cartItemsArr.push({
              item_id: item.sku,
              item_name: item.product_title,
              item_brand: 'Wildfork',
              item_category: window.gtmCartProductsMeta[item.product_id] && window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('category_')).length > 0 ? window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('category_'))[0].split('category_')[1] : undefined,
              item_category2: window.gtmCartProductsMeta[item.product_id] && window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('class_')).length > 0 ? window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('class_'))[0].split('class_')[1] : undefined,
              item_category3: undefined,
              item_category4: undefined,
              item_category5: undefined,
              avg_rating: itemCategory3[i] || undefined,
              reviews_count: itemCategory4[i] || undefined,
              item_variant: `${item.net_weight}KG`,
              price: (item.properties._price / 100).toFixed(2),
              quantity: `${item.quantity}`,
              item_list_id: undefined,
              item_list_name: undefined,
              index: undefined,
              discount: undefined,
              location_id: undefined,
              promotion_id: undefined,
              promotion_name: undefined,
              creative_name: undefined,
              creative_slot: undefined,
              is_in_stock: 'yes',
              cms_id: `${item.id}`,
              cms_product_id: `${item.product_id}`,
              cms_full_id: `${item.variant_id}`,
            });
          }

          window.dataLayer.push({
            event: 'view_cart_wf',
            ecommerce: {
              currency: 'MXN',
              value: cartItemsArr.reduce(
                // eslint-disable-next-line max-len
                (total, item) => total + (parseFloat(item.price) * (parseInt(item.quantity, 10) || 1)
                ), 0,
              ).toFixed(2),
              items: cartItemsArr,
            },
          });
        } else {
          for (let i = 0; i < this.cart.items.length; i += 1) {
            const item = this.cart.items[i];
            cartItemsArr.push({
              item_id: item.sku,
              item_name: item.product_title,
              item_brand: 'Wildfork',
              item_category: window.gtmCartProductsMeta[item.product_id] && window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('category_')).length > 0 ? window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('category_'))[0].split('category_')[1] : undefined,
              item_category2: window.gtmCartProductsMeta[item.product_id] && window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('class_')).length > 0 ? window.gtmCartProductsMeta[item.product_id].tags.filter((ev) => ev.startsWith('class_'))[0].split('class_')[1] : undefined,
              item_category3: undefined,
              item_category4: undefined,
              item_category5: undefined,
              avg_rating: undefined,
              reviews_count: undefined,
              item_variant: `${item.net_weight}KG`,
              price: `${(item.properties._price / 100).toFixed(2)}`,
              quantity: `${item.quantity}`,
              item_list_id: undefined,
              item_list_name: undefined,
              index: undefined,
              discount: undefined,
              location_id: undefined,
              promotion_id: undefined,
              promotion_name: undefined,
              creative_name: undefined,
              creative_slot: undefined,
              is_in_stock: 'yes',
              cms_id: `${item.id}`,
              cms_product_id: `${item.product_id}`,
              cms_full_id: `${item.variant_id}`,
            });
          }

          window.dataLayer.push({
            event: 'view_cart_wf',
            ecommerce: {
              currency: 'MXN',
              value: cartItemsArr.reduce(
                // eslint-disable-next-line max-len
                (total, item) => total + (parseFloat(item.price) * (parseInt(item.quantity, 10) || 1)
                ), 0,
              ).toFixed(2),
              items: cartItemsArr,
            },
          });
        }

        this.isCartOpen = true;
        document.body.classList.add('cart-flyout--is-opened');
      }
    },
    closeCart() {
      this.isCartOpen = false;
      document.body.classList.remove('cart-flyout--is-opened');
    },
    closeFlyoutsBlur(event) {
      const { target } = event;

      if (target.classList.contains('flyout__overlay')) {
        if (this.$refs.cartFlyout) this.closeCart();
        if (this.$refs.oosFlyout) this.closeRecommendations();
      }
    },
    openOOSRecommendations(e) {
      if (!this.isOOSRecommendationsOpen) {
        e.preventDefault();
        this.isOOSRecommendationsOpen = true;
        document.body.classList.add('oos-recommendations--is-opened');
      }
    },
    closeRecommendations() {
      this.isOOSRecommendationsOpen = false;
      document.body.classList.remove('oos-recommendations--is-opened');
    },
    closeSubscriptionBox() {
      this.isSubscriptionClosed = true;

      try {
        window.sessionStorage.setItem('subscription-bar-hidden', true);
      } catch (err) {
        window.console.warning(err);
      }
    },
  },
  created() {
    // Ensure we have a loaded cart if there are items
    // in the cart
    if (this.cart.item_count > 0) {
      CartRepository.getCart().then((cart) => {
        this.cart = cart;
      });
    }
  },
  mounted() {
    this.isSubscriptionClosed = sessionStorage.getItem('subscription-bar-hidden') !== null;

    // #todo need a better way to control the different state of the navs.
    // Ask Maxime Lacasse for the UX reasons.
    if (this.customer.id) {
      this.isAnnouncementBarDismissed = sessionStorage.getItem('dismissAnnouncementBar') !== null;

      if (!this.isAnnouncementBarDismissed) {
        document.body.classList.remove('layout--dismissed-announcement-bar');
      }
    }

    document.addEventListener('click', this.closeFlyoutsBlur);
    document.addEventListener('click', this.closeMegaNav);
    window.addEventListener('open-oos-recommendations', this.openOOSRecommendations);
  },
  destroyed() {
    document.body.classList.remove('cart-flyout--is-opened');
    document.removeEventListener('click', this.closeFlyoutsBlur);
    window.removeEventListener('open-oos-recommendations', this.openOOSRecommendations);
  },
};
