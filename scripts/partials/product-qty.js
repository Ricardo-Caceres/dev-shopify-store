class QuantitySpinner {
  constructor(container) {
    this.input = container.querySelector('input[type=number]');

    container.querySelectorAll('[data-role]').forEach(btn => btn.addEventListener('click', this.onControlClick.bind(this)));
    this.input.addEventListener('change', this.onInputChange.bind(this));
  }

  onControlClick(e) {
    e.preventDefault();

    let currentAction = e.currentTarget.dataset.role;
    let currentValue = parseInt(this.input.value);

    switch(currentAction) {
      case 'plus':
        this.updateValue(currentValue + 1);
        break;
      case 'minus':
        this.updateValue(currentValue - 1);
        break;
    }
  }

  onInputChange() {
    this.updateValue(parseInt(this.input.value));
  }

  updateValue(requested_value) {
    let new_value = Math.max(1, requested_value);

    if (this.input.max) {
      new_value = Math.min(this.input.max, new_value);
    }
    this.input.value = new_value;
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
