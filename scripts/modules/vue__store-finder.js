((theme, $) => {
  function init() {
    new Vue({
      el: '.vue-store-finder',
      delimiters: ['${', '}'],
      data: {
        infoToggleClass: 'js-info-active',
        stores: null
      },
      computed: {
        isLoaded: function() {
          return this.stores && Object.keys(this.stores).length > 0;
        },
        isError: function() {
          return this.stores && Object.keys(this.stores).length === 0;
        },
        resultCount: function () {
          return this.stores.length;
        },

      },
      mounted: function () {
        this.$nextTick(function () {
          this.getStores();
        })
      },
      methods: {
        getStores() {
          const that = this;

          $.get('https://dev-meatme-mx.myshopify.com/collections/hamburguesas/products/hamburguesa-de-res-kosher?view=stores')
            .then((data) => {
              let temp = JSON.parse(data);
              that.stores = temp.stores;
            }, (e) => {
              that.stores = {};
            })
        },
        processAMPM(string) {
          const times = string.split(':');
          const hour = parseInt(times[0]);
          let ampmOutput = [];

          if(hour > 12) {
            ampmOutput.push(hour - 12);
          } else if (hour === 0) {
            ampmOutput.push('12');
          } else {
            ampmOutput.push(hour);
          }

          if(parseInt(times[1]) > 0) {
            ampmOutput.push(':');
            ampmOutput.push(times[1]);
          }

          if(hour < 12 || hour === 24) {
            ampmOutput.push('AM');
          } else {
            ampmOutput.push('PM');
          }

          return ampmOutput.join('');
        },
        todayHours(hours) {
          let today = new Date().getUTCDay();

          if(today === 0) {
            today = 6;
          } else {
            today -= 1;
          }

          return `${this.processAMPM(hours[today].start_time)} - ${this.processAMPM(hours[today].end_time)}`;
        },
        shortDay(string) {
          return string.slice(0,3);
        },
        directionLink(store) {
          return `https://www.google.com/maps/dir/?api=1&${$.param({destination: [store.address.address1, store.address.address2, store.address.city, store.address.zip_code].join(' ')})}`
        },
        toggleDetails(index) {
          const element = document.querySelector(`.store[data-index='${index}']`);

          if(element.classList.contains(this.infoToggleClass)) {
            element.classList.remove(this.infoToggleClass);
          } else {
            element.classList.add(this.infoToggleClass);
          }
        }
      }
    });
  }

  $(init);
})(window.theme = window.theme || {}, jQuery);
