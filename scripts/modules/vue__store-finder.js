((theme, $) => {
  function init() {
    window.vueTest = new Vue({
      el: '.vue-store-finder',
      delimiters: ['${', '}'],
      data: {
        address: '',
        stores: null,
        geolocation: {
          latitude: '',
          longitude: ''
        },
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
            value: 30000,
            label: "No limit"
          }
        ],
        distanceShown: false,
        distanceSelected: 30000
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
      },
      mounted: function () {
        this.$nextTick(function () {
          this.getStores();
        })
      },
      methods: {
        getStores(params) {
          const that = this;

          $.get(`/apps/meat-me/stores?${params}&distance=${that.distanceSelected}&_=1573688018358`)
            .then((data) => {
              that.stores = data.stores;
            }, (e) => {
              that.stores = {};
            })
        },
        geolocate() {
          const that = this;
          let geoParams = 'longitude=-0&latitude=0';

          navigator.geolocation.getCurrentPosition(function(position) {
            geoParams = `longitude=-${position.coords.longitude}&latitude=${position.coords.latitude}`;
            that.getStores(geoParams);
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
