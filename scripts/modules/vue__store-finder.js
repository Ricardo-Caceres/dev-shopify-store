((theme, $) => {
  function init() {
    window.vueTest = new Vue({
      el: '.vue-store-finder',
      delimiters: ['${', '}'],
      data: {
        address: '',
        stores: null,
        latitude: '20',
        longitude: '30',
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
        geoKey: 'AIzaSyCiHJ0aa7VXYJ4oo8hN1fL1jsNwFG2w7oc'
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
          this.getStores();
        })
      },
      methods: {
        searchStores() {
          const that = this;

          const params = {
            address: that.address,
            key: that.geoKey,
            region: "mx"
          }

          $.get(`https://maps.googleapis.com/maps/api/geocode/json?${$.param(params)}`)
            .then((data) => {
              that.latitude = data.results[0].geometry.location.lat;
              that.longitude = data.results[0].geometry.location.lng;

              that.getStores();
            }, (e) => {
              that.stores = {};
            });
        },
        getStores() {
          const that = this;

          $.get(`/apps/meat-me/stores?longitude=${that.longitude}&latitude=${that.longitude}&distance=${that.distanceSelected}`)
            .then((data) => {
              that.stores = data.stores;
            }, (e) => {
              that.stores = {};
            })
        },
        geolocate() {
          const that = this;

          navigator.geolocation.getCurrentPosition(function(position) {
            that.longitude = position.coords.longitude;
            that.latitude = position.coords.latitude;
            that.getStores();
          });
        },
        openDistance() {
          $('.store-search__distance').slideToggle();
        },
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
