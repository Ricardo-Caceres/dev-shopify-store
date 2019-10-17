class QuantitySpinner {
  constructor(container) {
    this.input = container.querySelector('input[type=number]');

    container.querySelectorAll('[data-role]').forEach(btn => btn.addEventListener('click', this.onControlClick.bind(this)));
    this.input.addEventListener('change', this.onInputChange.bind(this));
  }

  onControlClick(e) {
    e.preventDefault();

    let currentAction = e.currentTarget.dataset.role;

    this.input.value = currentAction === 'plus' ? parseInt(this.input.value) + 1 : parseInt(this.input.value) - 1;
    this.input.value = Math.max(1, this.input.value);
  }

  onInputChange(e) {
    console.log('dawda');

    if (this.input.value > this.input.max) {
      this.input.value = this.input.max;
    }
  }
}

const Qty = ((document, window) => {
  let nodes;

  function init() {
    createSpinners();
  }

  function createSpinners() {
    nodes = document.querySelectorAll('.js-qty');

    nodes.forEach(function (node) {
      new QuantitySpinner(node);
    });
  }

  return {
    init,
  }
})(document, window);

window.addEventListener('DOMContentLoaded', Qty.init);
