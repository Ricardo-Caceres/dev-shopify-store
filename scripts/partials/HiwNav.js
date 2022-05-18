/**
 * Scroll smoothly to a position on the page
 *
 * @param {number} position - The position to scroll to
 */
function scrollToPosition(position) {
  window.scroll({
    top: position,
    left: 0,
    behavior: 'smooth',
  });
}

export default class {
  constructor(container) {
    this.sections = [...container.querySelectorAll('[data-nav-section]')];
    this.navItems = container.querySelectorAll('[data-nav-item]');
    this.navLinks = container.querySelectorAll('.js-nav-link');
    this.menu = container.querySelector('.js-how-it-works-menu');
    this.header = this.menu.querySelector('.js-how-it-works-header');
    this.headerTreadmill = this.header.querySelector('.js-how-it-works-header-treadmill');
    this.toggle = container.querySelector('.js-how-it-works-menu-toggle');
    this.scrollDownBtn = document.querySelector('.js-scroll-down');
    this.currentSection = '';
    this.NAVIGATION_THRESHOLD = 150;
    this.HEADER_NAVIGATION_ORDER = ['hero', 'shipping', 'delivery', 'enjoy', 'membership'];

    this.tick();
    this.update();

    this.navLinks.forEach((element) => element.addEventListener('click', this.navClick.bind(this)));

    this.toggle.addEventListener('click', this.toggleMenu.bind(this));
    this.scrollDownBtn.addEventListener('click', this.scrollDown.bind(this));
  }

  /**
   * Determine the current section
   */
  tick() {
    const scrollPosition = window.scrollY + this.NAVIGATION_THRESHOLD;

    const currentIndex = Object.keys(this.sections).find((index) => {
      const element = this.sections[index];
      return scrollPosition > element.offsetTop
        && scrollPosition < element.offsetTop + element.offsetHeight;
    });
    if (currentIndex) {
      const element = this.sections[currentIndex];
      this.currentSection = element.dataset.navSection;
    }
  }

  /**
   * Update any DOM elements based on the current
   * section
   */
  update() {
    this.navItems.forEach((element) => {
      element.classList.toggle('is-active', element.dataset.navItem === this.currentSection);
    });

    this.header.classList.toggle('is-active', this.currentSection && this.currentSection !== 'hero');
    this.menu.dataset.current = this.currentSection;

    const treadmillOffset = Math
      .max(this.HEADER_NAVIGATION_ORDER.indexOf(this.currentSection) - 1, 0) * 55;
    this.headerTreadmill.style.transform = `translateY(-${treadmillOffset}px)`;

    this.scrollDownBtn.classList.toggle('is-hidden', this.currentSection === this.HEADER_NAVIGATION_ORDER[this.HEADER_NAVIGATION_ORDER.length - 1]);
  }

  /**
   * Scroll to the appropriate menu when the user clicks on
   * a nav element
   *
   * @param {Event} event - Click event
   */
  navClick(event) {
    event.preventDefault();

    // Close the menu
    this.setMenuOpen(false);

    this.goToSection(event.currentTarget.href.split('#')[1]);
  }

  toggleMenu() {
    this.setMenuOpen(!this.menuOpen);
  }

  /**
   * Open or close the nav menu
   *
   * @param {boolean} menuOpen - Whether the menu should be open
   */
  setMenuOpen(menuOpen) {
    this.menuOpen = menuOpen;
    this.menu.classList.toggle('is-menu-open', this.menuOpen);
    document.body.classList.toggle('no-scroll', this.menuOpen);
  }

  /**
   * Scroll down the page.
   */
  scrollDown() {
    const currentSectionElement = this.sections.find(
      (element) => element.dataset.navSection === this.currentSection,
    );
    const scrollPosition = window.scrollY + window.innerHeight;
    const endDifference = (currentSectionElement.offsetTop
      + currentSectionElement.offsetHeight) - scrollPosition;

    // If the next section is already visible, scroll to it
    if (endDifference <= 0) {
      this.nextSection();
    // If we're almost to the end of the current section, scroll to the end of the section
    } else if (endDifference > 100 && endDifference < window.innerHeight) {
      scrollToPosition(
        currentSectionElement.offsetTop + currentSectionElement.offsetHeight - window.innerHeight,
      );
    // Scroll 1 page size
    } else {
      scrollToPosition(scrollPosition);
    }
  }

  /**
   * Scroll to the next section
   */
  nextSection() {
    const currentSectionIndex = this.HEADER_NAVIGATION_ORDER.indexOf(this.currentSection);
    const nextSection = this.HEADER_NAVIGATION_ORDER[currentSectionIndex + 1];

    if (nextSection) {
      this.goToSection(nextSection);
    }
  }

  /**
   * Scroll to a section
   *
   * @param {string} section - The section's name
   */
  goToSection(section) {
    scrollToPosition(this.sections.find(
      (element) => element.dataset.navSection === section,
    ).offsetTop - 74);
  }
}
