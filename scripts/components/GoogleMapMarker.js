/* eslint-disable camelcase */
import { POINT_MARKER_ICON_CONFIG } from '../objects/Google/mapSettings';

export default {
  name: 'GoogleMapMarker',
  props: {
    google: {
      type: Object,
      required: true,
    },
    map: {
      type: Object,
      required: true,
    },
    draggable: {
      type: Boolean,
    },
    dataAddress: {
      type: Object,
    },
  },
  data() {
    return {
      mapAddress: {},
    };
  },
  inject: ['addressText', 'changeAddressText', 'addCoordinates'],
  mounted() {
    const geocoder = new this.google.Geocoder();
    const infoWindow = new this.google.InfoWindow({
      minWidth: 250,
    });

    this.geocoder = geocoder;
    this.infoWindow = infoWindow;

    if (this.addressText.address1 !== null) {
      this.getCoordinatesByAddress(this.addressText)
        .then((result) => {
          const { results } = result;
          const { geometry } = results[0];
          const { location } = geometry;

          this.mapAddress = {
            ...this.addressText,
            latitude: location.lat(),
            longitude: location.lng(),
            coordinates: location.toJSON(),
          };

          this.marker = this.createMarkerAndInfoWindow(location, this.addressText);

          this.map.setCenter(location);
        });
    }
  },
  methods: {
    clear() {
      this.mapAddress = {};
    },
    clearMarker() {
      this.marker.setMap(null);
    },
    getCoordinatesByAddress(address) {
      const addressCostumer = `${address.address1} ${address.address2}, ${address.city}, ${address.province}, ${address.zip}`;
      return this.geocoder.geocode({ address: addressCostumer });
    },
    getAddressByCoordinates(coordinates) {
      return this.geocoder.geocode({ location: coordinates });
    },
    createMarkerAndInfoWindow(location, address) {
      if (this.marker) {
        this.clearMarker();
      }

      const { Marker } = this.google;
      const addressCostumer = `${address.address1} ${address.address2}, ${address.city}, ${address.province}, ${address.zip}`;

      const marker = new Marker({
        position: location,
        map: this.map,
        draggable: this.draggable,
        icon: {
          ...POINT_MARKER_ICON_CONFIG,
          origin: new this.google.Point(0, 0),
          anchor: new this.google.Point(12, 24),
          labelOrigin: new this.google.Point(12, 12),
        },
        animation: this.google.Animation.DROP,
      });

      this.infoWindow.setContent(addressCostumer);
      this.infoWindow.open(this.map, marker);

      marker.addListener('click', () => {
        this.infoWindow.setContent(addressCostumer);
        this.infoWindow.open(this.map, marker);
      });

      return marker;
    },
  },
  watch: {
    draggable(newVal) {
      this.marker.setDraggable(newVal);
      this.marker.addListener('dragend', () => {
        const coordinates = this.marker.position.toJSON();

        this.getAddressByCoordinates(coordinates)
          .then((result) => {
            const { results } = result;
            const { address_components } = results[0];
            const addressComponents = address_components;

            const statesCodes = {
              'Estado de México': 'MEX',
              Puebla: 'PUE',
              'Ciudad de México': 'DF',
            };
            const address1 = `${addressComponents[1].short_name} ${addressComponents[0].long_name}`;
            const address2 = addressComponents[addressComponents.length - 5].long_name;
            const city = addressComponents[addressComponents.length - 4].long_name;
            const provinceCode = Object.keys(
              statesCodes,
            ).find((state) => state === addressComponents[
              addressComponents.length - 3
            ].long_name);
            const province = statesCodes[provinceCode];
            const zip = addressComponents[addressComponents.length - 1].long_name;

            this.mapAddress = {
              ...this.mapAddress,
              address1,
              address2,
              city,
              province,
              zip,
              latitude: coordinates.lat,
              longitude: coordinates.lng,
              coordinates,
            };

            this.infoWindow.setContent(`${address1} ${address2}, ${city}, ${province}, ${zip}`);
            this.infoWindow.open(this.map, this.marker);

            this.changeAddressText({
              ...this.mapAddress,
              address1,
              address2,
              city,
              province,
              zip,
            });
          });
      });
    },
    dataAddress(newVal) {
      this.getCoordinatesByAddress(newVal)
        .then((result) => {
          const { results } = result;
          const { geometry } = results[0];
          const { location } = geometry;

          this.mapAddress = {
            ...newVal,
            latitude: location.lat(),
            longitude: location.lng(),
            coordinates: location.toJSON(),
          };

          this.$emit('update:draggable', false);

          this.marker = this.createMarkerAndInfoWindow(location, newVal);

          this.addCoordinates({
            ...newVal,
            latitude: location.lat(),
            longitude: location.lng(),
            coordinates: location.toJSON(),
          });

          this.map.setCenter(location);
        });
    },
  },
  render() {},
};
