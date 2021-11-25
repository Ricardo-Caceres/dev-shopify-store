import '../../styles/components/_ccpa__notice.scss';

export default {
  model: {
    prop: 'ccpaAccepted',
    event: 'accept',
  },
  props: {
    ccpaAccepted: {
      type: Boolean,
      required: true,
    },
  },
  methods: {
    closeCcpaNotice() {
      this.$emit('accept', true);
    },
  },
  mounted() {
    document.body.classList.add('layout--ccpa-shown');
    document.getElementById('MainContent').addEventListener('click', this.closeCcpaNotice);
  },
  destroyed() {
    document.body.classList.remove('layout--ccpa-shown');
    document.getElementById('MainContent').removeEventListener('click', this.closeCcpaNotice);
  },
};
