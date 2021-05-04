(function(theme) {

  const id = 'stores-map';

  const template = '<div id="map_container"></div>';

  const props = {
    stores: Array
  };

  const data = function() {
    return {
      map: null,
      markers: [],
    };
  };

  const watch = {
    map: 'updateMarkers',
    stores: 'updateMarkers',
  };

  const mounted = function() {
    theme.promises.map_loader.then(() => {
      this.map = new google.maps.Map(this.$el, {
        center: {lat: 25.775278, lng: -80.208889},
        zoom: 10,
        styles: [
          {
            "featureType": "poi.business",
            "elementType": "labels",
            "stylers": [
              {
                "visibility": "off"
              }
            ]
          }
        ]
      });
    });
  };

  const methods = {
    createMarker(store, index) {
      return new google.maps.Marker({
        position: { lat: store.location.latitude, lng: store.location.longitude },
        title: "Wild Fork",
        map: this.map,
        icon: {
          url: theme.assets.pin,
          size: new google.maps.Size(21, 25),
          origin: new google.maps.Point(0, 0),
          anchor: new google.maps.Point(10.5, 25),
          scaledSize: new google.maps.Size(21, 25),
          labelOrigin: new google.maps.Point(10.5, 10.5)
        },
        label: {
          text: (index + 1).toString(),
          color: "white",
          fontSize: "12px",
          fontWeight: "300",
          fontFamily: "Oswald",
        }
      });
    },
    updateMarkers() {
      if (!this.map) {
        return;
      }

      this.markers.splice(0).forEach(marker => marker.setMap(null));
      const storeBounds = new google.maps.LatLngBounds();
      this.stores.forEach((store, index) => {
        if (!store.location || !store.location.latitude || !store.location.longitude) {
          return;
        }
        this.markers.push(this.createMarker(store, index));
        storeBounds.extend({ lat: store.location.latitude, lng: store.location.longitude });
      });
      this.map.fitBounds(storeBounds, 40);
    },
  };

  Vue.component(id, { props, data, watch, mounted, methods, template });

})(window.theme = window.theme || {});
