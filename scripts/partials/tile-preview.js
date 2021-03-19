(($, theme) => {
  const PREVIEW_TOGGLE = 'is-show-preview';

  /**
   * Product tiles can show an alternate image.
   * This image is shown on desktop through css with :hover.
   * On mobile, this class adds touch events to set/remove a class
   * to replicate this feature.
   */

  class TileSlideshowPreview {
    constructor(tiles = []) {
      tiles.forEach(this.addTile.bind(this));
      document.addEventListener('touchcancel', this.touchCancel.bind(this));
    }

    addTile(tile) {
      tile.addEventListener('touchstart', this.touchStart.bind(this));
      tile.addEventListener('touchend', this.touchEnd.bind(this));
    }

    touchStart(event) {
      this.last_touch = event.touches[0];
    }

    touchCancel() {
      this.last_touch = null;
    }

    touchEnd(event) {
      let ending_touch = event.changedTouches[0];
      if (!this.last_touch || this.last_touch.target !== ending_touch.target) {
        return;
      }

      this.handleTouch(this.last_touch, ending_touch, event.currentTarget);
    }

    handleTouch(origin, end, current_target) {
      let delta_x = end.clientX - origin.clientX;
      let delta_y = end.clientY - origin.clientY;

      // Ignore swipes that move up or down too much
      if (Math.abs(delta_y) > 200) {
        return;
      }

      // Ignore swipes that are too small horizontally
      if (Math.abs(delta_x) < 30) {
        return;
      }

      current_target.classList.toggle(PREVIEW_TOGGLE, delta_x < 0);
    }
  }

  theme.tileSlideshowPreview = new TileSlideshowPreview();

  $(() => {
    document.querySelectorAll('.js-product-gallery-tile.is-gallery-candidate').forEach(theme.tileSlideshowPreview.addTile);
  });
})(jQuery, window.theme = window.theme || {});
