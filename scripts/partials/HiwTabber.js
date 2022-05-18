export default class {
  constructor(container) {
    this.tabs = container.querySelector('.js-how-it-works-tabs');
    this.track = container.querySelector('.js-how-it-works-tag-track');
    this.panes = container.querySelectorAll('[data-pane]');

    this.positions = [...this.panes].reduce((acc, cur, index, panes) => {
      acc[cur.dataset.pane] = `translateX(-${((index / panes.length) * 100).toFixed(0)}%)`;
      return acc;
    }, {});

    this.tabs.addEventListener('change', (event) => {
      this.track.style.transform = this.positions[event.target.value];
    });
  }
}
