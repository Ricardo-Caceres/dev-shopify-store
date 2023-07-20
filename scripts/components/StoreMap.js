import '../../styles/components/_store-map.scss';

export default {
  props: {
    mapsApi: {
      type: Object,
      required: true,
    },
    stores: {
      type: Array,
      required: true,
    },
    position: {
      type: Object,
      required: true,
    },
    defaultZoom: {
      type: Number,
      default: 15,
    },
  },
  data() {
    return {
      mapOpened: true,
      mapObject: null,
      markers: [],
    };
  },
  watch: {
    stores(stores) {
      this.clearMarkers();
      stores.length ? this.addMarkers(stores) : this.resetMap();
    },
  },
  mounted() {
    this.mapObject = new this.mapsApi.Map(this.$refs.map);
  },
  methods: {
    toggleMap() {
      this.mapOpened = !this.mapOpened;
    },
    addMarkers(stores) {
      const bounds = new this.mapsApi.LatLngBounds();

      stores.forEach((store, index) => {
        const { location: { latitude, longitude } } = store;
        const marker = new this.mapsApi.Marker({
          position: new this.mapsApi.LatLng(latitude, longitude),
          map: this.mapObject,
          label: {
            text: `${index + 1}`,
          },
        });

        this.markers.push(marker);
        bounds.extend(marker.position);
      });

      this.mapObject.fitBounds(bounds);

      const listener = window.google.maps.event.addListener(this.mapObject, 'idle', () => {
        if (this.stores.length === 1) {
          this.mapObject.setZoom(this.defaultZoom);
        }
        window.google.maps.event.removeListener(listener);
      });
    },
    clearMarkers() {
      this.markers.forEach((marker) => marker.setMap(null));
      this.markers = [];
    },
    resetMap() {
      const { latitude, longitude } = this.position;
      this.mapObject.setCenter(new this.mapsApi.LatLng(latitude, longitude));
      this.mapObject.setZoom(this.defaultZoom);
    },
  },
};
