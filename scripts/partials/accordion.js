(() => {
  class Accordion {
    constructor(elem) {
      this.element = elem;
      this.toggle = elem.querySelector('.js-accordion-toggle');
      this.content = elem.querySelector('.js-accordion-content');
      this.active = false;
      this._initialize();
    }

    _initialize() {
      this.toggle.addEventListener('click', () => {
        this._toggle();
      });

      window.addEventListener('resize', () => {
        this._updateHeight();
      });
    }

    _calculateHeight() {
      if (this.content.clientHeight) {
        this.content.style.height = "auto";
      }
      return this.content.scrollHeight + 'px';
    }

    _updateHeight() {
      if (this.active) {
        this.content.style.height = this._calculateHeight();
      } else {
        this.content.style.height = '';
      }
    }

    expand() {
      if (this.content.clientHeight) {
        this.content.style.height = "auto";
      }
      this.content.style.height = this._calculateHeight();
      this.element.classList.add('is-active');
      this.active = true;
      this.content.dispatchEvent(new CustomEvent('accordion:expand', { bubbles: true, detail: this }));
    }

    collapse() {
      this.content.style.height = '';
      this.element.classList.remove('is-active');
      this.active = false;
      this.content.dispatchEvent(new CustomEvent('accordion:collapse', { bubbles: true, detail: this }));
    }

    _toggle() {
      this.active ? this.collapse() : this.expand();
    }
  }

  // Events on which to initialize the Accordion objects
  const initEvents = ['DOMContentLoaded', 'hamburgerMenuNavMounted'];

  // Initialize Accordion objects
  initEvents.forEach(e => {
    document.addEventListener(e, () => {
      let accordions = [];

      Array.from(document.querySelectorAll('.js-accordion')).forEach(elem => {
        accordions.push(new Accordion(elem));
      });

      document.addEventListener('accordion:expand', (e) => {
        accordions.forEach(accordion => {
          if (accordion != e.detail) {
            accordion.collapse();
          }
        });
      });
    });
  });
})();
