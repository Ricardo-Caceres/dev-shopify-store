const Qty = ((document, window) => {

  let nodes;
  let btnPlus;
  let btnMinus;

  function init() {
    getElems();
    bindEvents();
  }

  function getElems() {
    nodes = document.querySelectorAll('.js-qty');
  }

  function bindEvents() {
    nodes.forEach(function (node) {
      btnMinus = node.querySelector('[data-role="minus"]');
      btnPlus = node.querySelector('[data-role="plus"]');

      btnMinus.addEventListener('click', onControlClick);
      btnPlus.addEventListener('click', onControlClick);
    });
  }

  function onControlClick(e) {
    e.preventDefault();

    let currentAction = e.currentTarget.dataset.role;
    let currentGrouping = e.currentTarget.dataset.grouping;
    let currentTarget = document.querySelector(`input[data-grouping="${currentGrouping}"]`);

    currentTarget.value = currentAction === 'plus' ? parseInt(currentTarget.value) + 1 : parseInt(currentTarget.value) - 1;
    currentTarget.value = Math.max(1, currentTarget.value);
  }

  return {
    init,
  }
})(document, window);

window.addEventListener('DOMContentLoaded', Qty.init);
