export default class {
  constructor(container) {
    this.content = container.querySelector('.js-enjoy-content');
    this.triggers = container.querySelectorAll('.js-enjoy-trigger');
    this.triggersHover = container.querySelectorAll('.js-enjoy-hover');
    this.tabs = container.querySelectorAll('.js-enjoy-tab');
    this.backgrounds = container.querySelectorAll('.js-enjoy-background');
    this.currentSection = '';
    this.contentPosition = this.content.getBoundingClientRect();
    this.video = container.querySelector('.hiw-enjoy__tab-video');
    this.isVideoPlaying = false;

    this.initTab();

    this.triggers.forEach((trigger) => trigger.addEventListener('click', (event) => {
      this.currentSection = event.target.dataset.tab;
      this.switchTab(event.target.dataset.tab);
    }));

    this.triggersHover.forEach((triggerHover) => triggerHover.addEventListener('mouseover', (event) => {
      this.previewTab(event.target.dataset.tab);
    }));

    this.triggersHover.forEach((triggerHover) => triggerHover.addEventListener('mouseout', () => {
      this.switchTab(this.currentSection);
    }));

    window.addEventListener('scroll', this.checkVideo.bind(this));
  }

  switchTab(el) {
    this.triggers.forEach((trigger) => {
      trigger.classList.toggle('js-active', trigger.dataset.tab === el);
    });

    this.tabs.forEach((tab) => {
      tab.classList.toggle('js-active', tab.dataset.tab === el);
    });

    this.backgrounds.forEach((background) => {
      background.classList.toggle('js-active', background.dataset.tab === el);
    });
  }

  previewTab(el) {
    this.backgrounds.forEach((background) => {
      background.classList.toggle('js-active', background.dataset.tab === el);
    });
  }

  initTab() {
    this.currentSection = this.tabs[0].dataset.tab;
    this.triggers[0].classList.add('js-active');
    this.tabs[0].classList.add('js-active');
    this.backgrounds[0].classList.add('js-active');
  }

  checkVideo() {
    this.contentPosition = this.content.getBoundingClientRect();

    if (this.contentPosition.top < 200 && !this.isVideoPlaying) {
      this.isVideoPlaying = true;
      this.video.play();
    }
  }
}
