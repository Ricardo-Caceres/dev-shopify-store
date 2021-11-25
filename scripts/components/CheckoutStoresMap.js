const { assets: { pin: pinAssetUrl } } = window.theme;

/**
 * CheckoutStoresMap component definition
 * This component renders a map of pickup addresses
 *
 * @type {object}
 */
export default {
  template: '<div id="map_container" class="stores-map"></div>',
  props: {
    stores: Array,
    mapsApi: Object,
  },
  data() {
    return {
      map: null,
      markers: [],
    };
  },
  watch: {
    map: 'updateMarkers',
    stores: 'updateMarkers',
  },
  mounted() {
    this.map = new this.mapsApi.Map(this.$el, {
      center: { lat: 25.775278, lng: -80.208889 },
      zoom: 10,
      styles: [
        {
          featureType: 'poi.business',
          elementType: 'labels',
          stylers: [
            {
              visibility: 'off',
            },
          ],
        },
      ],
    });
  },
  methods: {
    createMarker(store, index) {
      return new this.mapsApi.Marker({
        position: { lat: store.location.latitude, lng: store.location.longitude },
        title: 'Wild Fork',
        map: this.map,
        icon: {
          url: pinAssetUrl,
          size: new this.mapsApi.Size(21, 25),
          origin: new this.mapsApi.Point(0, 0),
          anchor: new this.mapsApi.Point(10.5, 25),
          scaledSize: new this.mapsApi.Size(21, 25),
          labelOrigin: new this.mapsApi.Point(10.5, 10.5),
        },
        label: {
          text: (index + 1).toString(),
          color: 'white',
          fontSize: '12px',
          fontWeight: '300',
          fontFamily: 'Oswald',
        },
      });
    },
    updateMarkers() {
      this.markers.splice(0).forEach((marker) => marker.setMap(null));
      const storeBounds = new this.mapsApi.LatLngBounds();
      this.stores.forEach((store, index) => {
        if (!store.location || !store.location.latitude || !store.location.longitude) {
          return;
        }
        this.markers.push(this.createMarker(store, index));
        storeBounds.extend({ lat: store.location.latitude, lng: store.location.longitude });
      });
      this.map.fitBounds(storeBounds, 40);
    },
  },
};
