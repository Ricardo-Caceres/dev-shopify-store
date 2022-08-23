import Modal from '../components/Modal';

import '../../styles/sections/_video.scss';

export default {
  name: 'Video',
  components: {
    Modal,
  },
  data() {
    return {
      isVideoModalOpen: false,
    };
  },
  methods: {
    openModal() {
      this.isVideoModalOpen = true;
    },
  },
};
