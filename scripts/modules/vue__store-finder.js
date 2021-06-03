((theme, $) => {
  function init() {
    const vueStoreFinder = document.querySelector('.vue-store-finder');

    if(!vueStoreFinder) {
      return;
    }
    new Vue({
      el: vueStoreFinder,
      name: 'store-locator',
      delimiters: ['${', '}'],
      data: {
        address: theme.customer.zip,
        stores: null,
        latitude: '',
        longitude: '',
        distances: [
          {
            value: 10,
            label: "10 km"
          },
          {
            value: 25,
            label: "25 km"
          },
          {
            value: 50,
            label: "50 km"
          },
          {
            value: 300000,
            label: "Sin límites"
          }
        ],
        distanceShown: false,
        distanceSelected: 300000,
        distanceEl: null,
        distanceOpenClass: 'vue-is-opened',
        usedGeolocation: false,
        currentLocation: '',
        mapOpened: true,
        mapWrapper: null,
        mapEl: null,
        mapObj: null,
        markers: []
      },
      computed: {
        isLoaded: function() {
          return this.stores && Object.keys(this.stores).length > 0;
        },
        isError: function() {
          return this.stores && Object.keys(this.stores).length === 0;
        },
        resultCount: function () {
          return this.isLoaded? this.stores.length : 0;
        },
        selectedLabel: function() {
          return this.distances.find(distance => distance.value === this.distanceSelected).label;
        }
      },
      mounted: function () {
        this.$nextTick(function () {
          this.distanceEl = $('.store-search__distance', this.$el);
          this.mapWrapper = $('.vue-map-wrapper', this.$el);
          this.mapEl = this.$el.querySelector('.vue-map');

          this.initMap();
        });
      },
      methods: {
        searchStores() {
          const geocoder = new google.maps.Geocoder();

          geocoder.geocode({'address': this.address, 'region': 'MX'}, (results, status) => {
            switch (status) {
              case 'OK':
                this.latitude = results[0].geometry.location.lat();
                this.longitude = results[0].geometry.location.lng();
                this.getStores();
                break;
              default:
                setTimeout(function () {
                  this.stores = [];
                }, 100);
                break;
            }
          });

          this.usedGeolocation = false;
          this.currentLocation = this.address;
        },
        getStores() {
          $.get(`/apps/meat-me/stores?longitude=${this.longitude}&latitude=${this.latitude}&distance=${this.distanceSelected}`)
            .then((data) => {
              this.stores = data.stores;
            }, (e) => {
              this.stores = [];
            })
            .always(() => {
              this.addMarkers();
            })
        },
        geolocate() {
          navigator.geolocation.getCurrentPosition((position) => {
            this.longitude = position.coords.longitude;
            this.latitude = position.coords.latitude;
            this.getStores();
            this.usedGeolocation = true;
          });
        },
        openDistance(event) {
          this.distanceEl.clearQueue();
          this.distanceEl.stop();

          if(this.distanceShown) {
            event.target.classList.remove(this.distanceOpenClass);
            this.distanceEl.slideUp();
            this.distanceShown = false;
          } else {
            event.target.classList.add(this.distanceOpenClass);
            this.distanceEl.slideDown();
            this.distanceShown = true;
          }
        },
        toggleMap() {
          this.mapWrapper.clearQueue();
          this.mapWrapper.stop();

          if(this.mapOpened) {
            this.mapWrapper.slideUp();
            this.mapOpened = false;
          } else {
            this.mapWrapper.slideDown();
            this.mapOpened = true;
          }
        },
        initMap() {
          this.mapObj = new google.maps.Map(this.mapEl);
          this.searchStores();
        },
        addMarkers() {
          this.clearMarkers();

          if(this.stores.length == 0) {
            this.mapObj.setCenter(new google.maps.LatLng(this.latitude, this.longitude));
            this.mapObj.setZoom(10);
            return;
          }

          let bounds = new google.maps.LatLngBounds();

          for (let i = 0; i < this.stores.length; i++) {
            var marker = new google.maps.Marker({
              position: new google.maps.LatLng(this.stores[i].location.latitude, this.stores[i].location.longitude),
              map: this.mapObj
            });

            this.markers.push(marker);
            bounds.extend(marker.position);
            this.mapObj.fitBounds(bounds);
          }

          const listener = google.maps.event.addListener(this.mapObj, "idle", () => {
            if(this.stores.length == 1) {
              this.mapObj.setZoom(10);
            }
            google.maps.event.removeListener(listener);
          });
        },
        clearMarkers() {
          this.markers.forEach(marker => marker.setMap(null));
          this.markers = [];
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
