((theme, $) => {
  function init() {
    window.vueTest = new Vue({
      el: '.vue-store-finder',
      delimiters: ['${', '}'],
      data: {
        address: '',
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
            label: "No limit"
          }
        ],
        distanceShown: false,
        distanceSelected: 300000,
        geoKey: 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc',
        distanceEl: null,
        distanceOpenClass: 'vue-is-opened',
        usedGeolocation: false,
        currentLocation: '',
        mapTrigger: null,
        mapOpened: true,
        mapWrapper: null,
        mapEl: null,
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
          this.mapTrigger = $('.store-search__map-trigger', this.$el);
          this.mapWrapper = $('.store-locator__map', this.$el);
          this.mapEl = document.querySelector('.store-locator__map-content');
        });
      },
      methods: {
        searchStores() {
          const geocoder = new google.maps.Geocoder();

          geocoder.geocode({'address': this.address}, (results, status) => {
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
              this.initMap();
            }, (e) => {
              this.stores = [];
              this.initMap();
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
          event.target.classList.toggle(this.distanceOpenClass);
          this.distanceEl.slideToggle();
        },
        toggleMap() {
          console.log(this.mapWrapper);
          if(this.mapOpened) {
            this.mapWrapper.slideUp();
            this.mapOpened = false;
          } else {
            this.mapWrapper.slideDown();
            this.mapOpened = true;
          }
        },
        initMap() {
          const map = new google.maps.Map(this.mapEl);

          if(this.stores.length == 0) {
            map.setCenter(new google.maps.LatLng(this.latitude, this.longitude));
            map.setZoom(10);
            return;
          }

          let bounds = new google.maps.LatLngBounds();

          for (var i = 0; i < this.stores.length; i++) {
            var marker = new google.maps.Marker({
              position: new google.maps.LatLng(this.stores[i].location.latitude, this.stores[i].location.longitude),
              map: map
            });

            bounds.extend(marker.position);
            map.fitBounds(bounds);
          }

          const listener = google.maps.event.addListener(map, "idle", () => {
            if(this.stores.length == 1) {
              map.setZoom(10);
            }
            google.maps.event.removeListener(listener);
          });
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
