(function() {

  const id = 'form-select';

  const template = '#form-select';

  const props = {
    value: String,
    options: {
      type: Array,
      required: true
    },
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    messages: Object,
    validation: Object,
  };

  Vue.component(id, { props, template });

})();
