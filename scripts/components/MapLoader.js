import Repository from '../objects/Google/Repository';

import '../../styles/components/_set-location-user.scss';

export default {
  name: 'MapLoader',
  template: `
  <div class="google-map">
  <div
    class="google-map"
    ref="googleMap"
  ></div>
  <template v-if="Boolean(this.google) && Boolean(this.map)">
    <div>
      <slot
        :google="google"
        :map="map"
      />
    </div>
  </template>
</div>`,

  props: {
    mapConfig: Object,
    data: Object,
  },

  data() {
    return {
      google: null,
      map: null,
      isLoaded: true,
    };
  },
  async mounted() {
    this.mapContainer = this.$refs.googleMap;
    const googleMapApi = await Repository.getMapsApi();
    this.google = googleMapApi;

    setTimeout(() => {
      this.initializeMap();
    }, 2000);
  },

  methods: {
    initializeMap() {
      this.map = new this.google.Map(this.mapContainer, this.mapConfig);
      if (this.google && this.map) {
        this.$emit('map-loaded', { google: this.google, map: this.map });
      } else {
        setTimeout(() => {
          this.initializeMap();
        }, 5000);
      }
    },
  },
};
