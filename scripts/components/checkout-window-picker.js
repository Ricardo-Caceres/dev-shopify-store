(function($) {

  const slider_settings = {
    dates: {
      slidesToScroll: 1,
      slidesToShow: 4,
      arrows: true,
      infinite: false,
      centerMode: false,
      autoplay: false,
      prevArrow: '.js-window-date-prev',
      nextArrow: '.js-window-date-next',
      responsive: [
        {
          breakpoint: 612,
          settings: {
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 375,
          settings: {
            slidesToShow: 2,
          }
        }
      ]
    },
    times: {
      slidesToScroll: 1,
      slidesToShow: 6,
      arrows: true,
      infinite: false,
      centerMode: false,
      autoplay: false,
      prevArrow: '.js-window-time-prev',
      nextArrow: '.js-window-time-next',
      responsive: [
        {
          breakpoint: 555,
          settings: {
            slidesToShow: 5,
          }
        },
        {
          breakpoint: 375,
          settings: {
            slidesToShow: 3,
          }
        }
      ]
    }
  };

  const id = 'window-picker';

  const template = '#checkout-window-picker';

  const model = {
    prop: 'selectedWindow',
    event: 'select-window',
  };

  const props = {
    windows: Array,
    selectedWindow: Object,
    shippingPrice: Number,
  };

  const data = function() {
    return {
      selectedDate: (this.selectedWindow || this.windows[0]) ? [this.selectedWindow || this.windows[0]].start_time.toDateString() : null,
    };
  };

  const computed = {
    sortedWindows() {
      return this.windows.reduce((windows, window) => {
        const key = window.start_time.toDateString();
        if (!(key in windows)) {
          windows[key] = [];
        }
        windows[key].push(window);
        return windows;
      }, {});
    },
    dates() {
      return Object.keys(this.sortedWindows).map(key => {
        const start = this.$options.filters.formattedDateTime(this.sortedWindows[key][0].start_time);
        const unavailable = this.sortedWindows[key].every(window => !window.available);
        return {
          key: key,
          available: !unavailable,
          day: start.day,
          month: start.month,
          date: start.date
        };
      }, {});
    },
    times() {
      return Object.keys(this.sortedWindows).reduce((times, key) => {
        times[key] = this.sortedWindows[key].map(window => {
          const start = this.$options.filters.formattedDateTime(window.start_time);
          const end = this.$options.filters.formattedDateTime(window.end_time);
          const moreThanHourDifference = Math.abs(window.end_time - window.start_time) > 3600000;

          return {
            startTime: start.hours + `<span>${start.meridiem}</span>`,
            endTime: end.hours + `<span>${end.meridiem}</span>`,
            window: window,
            moreThanHourDifference: moreThanHourDifference
          };
        });
        return times;
      }, {});
    },
    timeslots() {
      if (this.times[this.selectedDate]) {
        return this.times[this.selectedDate].filter(time => time.window.available)
      }
      return this.times[this.selectedDate] || [];
    },
    dateOnly() {
      if (!this.timeslots.length) {
        return true;
      }
      return this.timeslots[0].window.end_time - this.timeslots[0].window.start_time === 86399000;
    },
    windowPrice() {
      if (this.shippingPrice === null) {
        return '';
      }
      return this.shippingPrice === 0 ? 'Free' : this.$options.filters.money(this.shippingPrice, {cents: true});
    },
    windowsAvailable() {
      return this.windows.some(window => window.available);
    }
  };

  const watch = {
    windows(windows, oldWindows) {
      this.selectWindow(windows.find(window => window.available) || null);
      if (oldWindows.length) {
        $(this.$refs.dates).slick('unslick');
      }
      if (windows.length) {
        this.$nextTick(function() {
          $(this.$refs.dates).slick(slider_settings.dates);
        });
      }
    },
    selectedWindow(window) {
      this.selectedDate = (window || this.windows[0]) ? (window || this.windows[0]).start_time.toDateString() : null;
    },
    timeslots(timeslots, oldTimeslots) {
      if (oldTimeslots.length) {
        $(this.$refs.times).slick('unslick');
      }
      if (timeslots.length) {
        this.$nextTick(function() {
          $(this.$refs.times).slick(slider_settings.times);
        });
      }
    }
  };

  const methods = {
    selectDate(date) {
      this.selectedDate = date;
      this.selectWindow(this.times[date].map(time => time.window).find(window => window.available) || null);
    },
    selectWindow(window) {
      this.$emit('select-window', window);
    },
  };

  Vue.component(id, { model, props, data, computed, watch, methods, template });

})(jQuery);
