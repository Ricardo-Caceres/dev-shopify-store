import MapLoader from './MapLoader';
import GoogleMapMarker from './GoogleMapMarker';
import { mapSettings } from '../objects/Google/mapSettings';
import '../../styles/components/_set-location-user.scss';

export default {
  template: `
  <div class="map-container">
  <MapLoader
    :mapConfig="mapConfig"
    @map-click="handleMapClick"
  >
    <template slot-scope="{ google, map }">
      <GoogleMapMarker
        :google="google"
        :map="map"
        :draggable="draggable"
        :dataAddress="address"
        @update:draggable="updateDraggable"
      />
    </template>
  </MapLoader>
  <button
  @click="makeDraggable"
  class="btn-action-orange"
  >AJUSTAR MARCADOR</button>
</div>`,
  components: {
    MapLoader,
    GoogleMapMarker,
  },
  props: {
    address: Object,
  },
  data() {
    return {
      draggable: false,
    };
  },
  computed: {
    mapConfig() {
      return mapSettings;
    },
  },
  methods: {
    makeDraggable() {
      this.draggable = true;
    },
    handleMapClick(event) {
      this.$emit('map-click', event);
    },
    updateDraggable(newVal) {
      this.draggable = newVal;
    },
  },
};
