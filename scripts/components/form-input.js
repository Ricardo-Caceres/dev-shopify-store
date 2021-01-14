(function() {

  const id = 'form-input';

  const template = '#form-input';

  const props = {
    value: String,
    type: {
      type: String,
      default: 'text'
    },
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    maxlength: {
      type: Number,
    },
    messages: Object,
    validation: Object,
  };

  Vue.component(id, { props, template });

})();
