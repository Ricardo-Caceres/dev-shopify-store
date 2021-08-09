(() => {

  const id = 'checkout-navigation';

  const template = '#checkout-navigation-template';

  const props = {
    stepIndex: Number,
    steps: Array
  };

  const model = {
    prop: 'stepIndex',
    event: 'select-step'
  };

  const methods = {
    nextStep(step, index) {
      step.action ? step.action() : this.$emit('select-step', index);
    }
  };

  Vue.component(id, { props, model, methods, template });

})();
