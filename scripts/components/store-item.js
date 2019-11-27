((theme, Vue, $) => {
  /**
   * A vue component to represent a store
   */
  Vue.component('store-item', {
    delimiters: ['${', '}'],
    props: {
      store: {
        type: Object,
        required: true
      },
      index: {
        type: Number,
        required: true
      }
    },
    data: function() {
      return {
        infoToggleClass: 'js-info-active'
      };
    },
    computed: {
      todayHours: function() {
        let today = new Date().getUTCDay();

        if(today === 0) {
          today = 6;
        } else {
          today -= 1;
        }

        return `${this.processAMPM(this.store.hours[today].start_time)} - ${this.processAMPM(this.store.hours[today].end_time)}`;
      },
      directionLink: function() {
        return `https://www.google.com/maps/dir/?api=1&${$.param({destination: [this.store.address.address1, this.store.address.address2, this.store.address.city, this.store.address.zip_code].join(' ')})}`
      }
    },
    mounted: function() {
      $('.js-open-modal', this.$el).on('click',function() {
        const store_index = $(this).data("store-index");
        theme.modal.showModal(`store-view-${store_index}`);
      })
    },
    methods: {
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
      shortDay(string) {
        return string.slice(0,3);
      },
      toggleDetails(index) {
        const element = document.querySelector(`.store[data-index='${index}']`);

        if(element.classList.contains(this.infoToggleClass)) {
          element.classList.remove(this.infoToggleClass);
        } else {
          element.classList.add(this.infoToggleClass);
        }
      }
    },
    template: "#vue-store-item"
  });
})((window.theme = window.theme || {}), window.Vue, jQuery);
