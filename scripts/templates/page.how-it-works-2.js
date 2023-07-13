/* eslint-disable no-new */
import { load } from '../utilities/vue';
import HowItWorksNavigation from '../partials/HiwNav';
import HowItWorksScroll from '../partials/HiwScroll';
import HowItWorksTabber from '../partials/HiwTabber';

import HowItWorksEnjoyTabs from '../partials/HiwEnjoy';

import HiwDelivery from '../instances/HiwDelivery';

import '../../styles/templates/how-it-works.scss';

/**
 * @param {HTMLElement} howItWorksContainer
 */
const init = () => {
  const howItWorksContainer = document.querySelector('.js-how-it-works');

  if (!howItWorksContainer) {
    return;
  }

  const navigationElements = new HowItWorksNavigation(howItWorksContainer);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        navigationElements.tick();
        navigationElements.update();
        ticking = false;
      });
    }
  });

  const tabbers = Array.from(howItWorksContainer.querySelectorAll('.js-how-it-works-tabber'));
  tabbers.forEach((tabber) => new HowItWorksTabber(tabber));

  new HowItWorksScroll(howItWorksContainer);

  const enjoySection = howItWorksContainer.querySelector('.js-enjoy');
  new HowItWorksEnjoyTabs(enjoySection);
};

load({
  hiwDelivery: () => Promise.resolve(HiwDelivery),
})
  .then(() => {
    init();
  });
