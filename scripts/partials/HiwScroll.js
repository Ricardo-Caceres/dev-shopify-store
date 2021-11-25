import lottie from 'lottie-web';
import ScrollMagic from 'scrollmagic';
import {
  TweenMax, TimelineMax, Linear, Quart,
} from 'gsap/all';
import { ScrollMagicPluginGsap } from 'scrollmagic-plugin-gsap';

ScrollMagicPluginGsap(ScrollMagic, TweenMax, TimelineMax);

export default class {
  constructor(container) {
    // Initialize scroll magic controller
    const controller = new ScrollMagic.Controller();

    const appContainer = document.querySelector('.js-how-it-works-app');

    if (appContainer) {
      // Init tweens for app icon
      const appTween = new TimelineMax()
        .add([
          TweenMax.fromTo('.js-how-it-works-app', 1, { transform: 'translateY(10%)' }, { transform: 'translateY(-10%)', ease: Linear.easeNone }),
        ]);

      this.appScene = new ScrollMagic.Scene({ triggerElement: '.js-how-it-works-hero' })
        .setTween(appTween)
        .addTo(controller);
    }

    const storesTween = new TimelineMax()
      .add([
        TweenMax.fromTo('.js-how-it-works-background', 1, { scale: 1.5 }, { scale: 1 }),
      ]);

    this.storesScene = new ScrollMagic.Scene({ triggerElement: '.js-how-it-works-delivery' })
      .setTween(storesTween)
      .addTo(controller);

    // Init tweens for delivery method parallax effects
    const deliveryTween = new TimelineMax()
      .add([
        TweenMax.fromTo('.js-insulated-bag', 1, { transform: 'translateY(10%)' }, { transform: 'translateY(-10%)', ease: Linear.easeNone }),
        TweenMax.fromTo('.js-insulated-box', 1, { transform: 'translateY(-10%)' }, { transform: 'translateY(10%)', ease: Linear.easeNone }),
      ]);

    // Init tweens for insulated box day/night fade effects
    const insulatedSystemTween = new TimelineMax().add([
      TweenMax.fromTo('.js-night-time', 1, { opacity: 1 }, { opacity: 0, ease: Linear.easeNone }),
      TweenMax.fromTo('.js-day-time', 1, { opacity: 0 }, { opacity: 1, ease: Linear.easeNone }),
      TweenMax.fromTo('.js-delivery-system-background', 1, { opacity: 1 }, { opacity: 0, ease: Linear.easeNone }),
    ]);

    // Init lottie animation for sun and moon
    const sunMoonAnimation = lottie.loadAnimation({
      container: container.querySelector('.js-sun-moon-animation'), // the dom element that will contain the animation
      renderer: 'svg',
      path: 'https://cdn.shopify.com/s/files/1/2530/7762/files/sun-moon-white.json?v=1585321927', // the path to the animation json
    });

    this.sunMoonAnimation = sunMoonAnimation;
    this.insulatedSystemTween = insulatedSystemTween;
    sunMoonAnimation.addEventListener('DOMLoaded', () => {
      insulatedSystemTween.add(TweenMax.fromTo({ frame: 1 }, 1, { frame: 1 }, {
        frame: sunMoonAnimation.totalFrames - 1,
        onUpdate() {
          sunMoonAnimation.goToAndStop(Math.round(this.targets()[0].frame), true);
        },
        ease: Quart.easeIn,
      }), 0);
    });

    // Init scenes for delivery system
    this.deliveryScene = new ScrollMagic.Scene({ triggerElement: '.js-how-it-works-tag-track' })
      .setTween(deliveryTween)
      .addTo(controller);
    this.insulatedScene = new ScrollMagic.Scene({ triggerElement: '.js-how-it-works-tag-track' })
      .setTween(insulatedSystemTween)
      .addTo(controller);

    // init enjoy animations
    const enjoyBackgroundTween = new TimelineMax().add([
      TweenMax.fromTo('.js-enjoy-first-background', 1, { scale: 1.5 }, { scale: 1 }),
    ]);

    const enjoyAsideTween = new TimelineMax().add([
      TweenMax.fromTo('.js-hiw-enjoy-aside', 1, { transform: 'translate(calc(100% + 20px), -50%)' }, { transform: 'translate(0, -50%)' }),
    ]);

    this.enjoyBackgroundScene = new ScrollMagic.Scene({ triggerElement: '.js-enjoy-content' })
      .setTween(enjoyBackgroundTween)
      .addTo(controller);

    this.enjoyAsideScene = new ScrollMagic.Scene({ triggerElement: '.js-enjoy-content' })
      .setTween(enjoyAsideTween)
      .addTo(controller);

    // Init tweens membership parallax elements
    const membershipTween = new TimelineMax().add([
      TweenMax.fromTo('.js-hiw-membership-content', 1, { transform: 'translateY(20%)' }, { transform: 'translateY(-20%)', ease: Linear.easeNone }),
      TweenMax.fromTo('.js-hiw-membership-aside', 1, { transform: 'translateY(45%)' }, { transform: 'translateY(-45%)', ease: Linear.easeNone }),
    ]);

    this.membershipScene = new ScrollMagic.Scene({ triggerElement: '.js-hiw-membership' })
      .setTween(membershipTween)
      .addTo(controller);

    const personalShopperTween = new TimelineMax().add([
      TweenMax.fromTo('.js-personal-shopper-pre', 1, { transform: 'translateX(-50vw)' }, { transform: 'translateX(0vw)', ease: Linear.easeNone }),
      TweenMax.fromTo('.js-personal-shopper-post', 1, { transform: 'translateX(50vw)' }, { transform: 'translateX(0vw)', ease: Linear.easeNone }),
      TweenMax.fromTo('.js-personal-shopper-background-desktop', 1, { scale: 1.2 }, { scale: 1, ease: Linear.easeNone }),
      TweenMax.fromTo('.js-personal-shopper-background-mobile', 1, { scale: 1.2 }, { scale: 1, ease: Linear.easeNone }),
    ]);

    this.personalShopperScene = new ScrollMagic.Scene({ triggerElement: '.js-personal-shopper' })
      .setTween(personalShopperTween)
      .addTo(controller);

    this.breakpoint = 720; // #tood test

    this.update();

    let ticking = false;
    window.addEventListener('resize', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          this.update();
          ticking = false;
        });
      }
    });
  }

  update() {
    const desktop = window.innerWidth > this.breakpoint;

    const deliveryElementHeight = this.deliveryScene.triggerElement().offsetHeight;
    this.deliveryScene.offset(-deliveryElementHeight * 0.2);
    this.deliveryScene.duration(deliveryElementHeight * 1.4);
    this.deliveryScene.enabled(desktop);

    const insulatedElementHeight = this.insulatedScene.triggerElement().offsetHeight;
    this.insulatedScene.offset(insulatedElementHeight * 0.4);
    this.insulatedScene.duration(insulatedElementHeight * 0.2);

    const membershipElementHeight = this.membershipScene.triggerElement().offsetHeight;

    if (desktop) {
      this.membershipScene.offset(-membershipElementHeight * 0.2);
      this.membershipScene.duration(membershipElementHeight * 1.4);
    } else {
      this.membershipScene.offset(-membershipElementHeight * 0.05);
      this.membershipScene.duration(membershipElementHeight * 1.1);
    }

    const enjoyElementHeight = this.enjoyAsideScene.triggerElement().offsetHeight;
    this.enjoyBackgroundScene.offset(-enjoyElementHeight * 0.3);
    this.enjoyBackgroundScene.duration(enjoyElementHeight * 1);
    this.enjoyAsideScene.offset(-enjoyElementHeight * 0.3);
    this.enjoyAsideScene.duration(enjoyElementHeight * 0.7);

    const personalShopperHeight = this.personalShopperScene.triggerElement().offsetHeight;
    this.personalShopperScene.offset(-personalShopperHeight * 0.2);
    this.personalShopperScene.duration(personalShopperHeight * 0.7);

    if (this.appScene) {
      const appHeight = this.appScene.triggerElement().offsetHeight;
      this.appScene.offset(appHeight * 0.5);
      this.appScene.duration(appHeight * 0.7);
      this.appScene.enabled(desktop);
    }

    const storesHeight = this.storesScene.triggerElement().offsetHeight;
    this.storesScene.offset(-storesHeight * 0.2);
    this.storesScene.duration(storesHeight * 0.7);
    this.storesScene.enabled(desktop);
  }
}
