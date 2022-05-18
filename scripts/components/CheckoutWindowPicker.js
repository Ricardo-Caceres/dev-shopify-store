import TinySlider from 'vue-tiny-slider';

import '../../styles/components/_checkout-window-picker.scss';

const sliderSettings = {
  dates: {
    items: 2,
    gutter: 8,
    controls: true,
    controlsContainer: '#arrows_dates',
    loop: false,
    nav: false,
    responsive: {
      480: {
        items: 3,
      },
      720: {
        items: 4,
      },
    },
  },
  times: {
    items: 3,
    gutter: 8,
    controls: true,
    controlsContainer: '#arrows_times',
    loop: false,
    nav: false,
    responsive: {
      480: {
        items: 4,
      },
      720: {
        items: 6,
      },
    },
  },
};

/**
 * CheckoutWindowPicker component definition
 * This component renders the window picket
 *
 * @type {object}
 */
export default {
  template: '#checkout-window-picker',
  components: {
    TinySlider,
  },
  model: {
    prop: 'selectedWindow',
    event: 'select-window',
  },
  props: {
    windows: Array,
    selectedWindow: Object,
  },
  data() {
    return {
      selectedDate: (this.selectedWindow || this.windows[0])
        ? [this.selectedWindow || this.windows[0]].start_time.toDateString()
        : null,
      sliderSettings,
      showDates: true,
      showTimes: false,
    };
  },
  computed: {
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
      return Object.keys(this.sortedWindows).map((key) => {
        const start = this.$options.filters.formattedDateTime(
          this.sortedWindows[key][0].start_time,
        );
        const unavailable = this.sortedWindows[key].every((window) => !window.available);
        return {
          key,
          available: !unavailable,
          day: start.day,
          month: start.month,
          date: start.date,
        };
      }, {});
    },
    times() {
      return Object.keys(this.sortedWindows).reduce((times, key) => {
        times[key] = this.sortedWindows[key].map((window) => {
          const start = this.$options.filters.formattedDateTime(window.start_time);
          const end = this.$options.filters.formattedDateTime(window.end_time);
          return {
            startTime: `${start.hours}<span>${start.meridiem}</span>`,
            endTime: `${end.hours}<span>${end.meridiem}</span>`,
            window,
          };
        });
        return times;
      }, {});
    },
    timeslots() {
      return this.times[this.selectedDate] || [];
    },
    isAllDayDelivery() {
      if (!this.timeslots.length) {
        return true;
      }

      const startHour = new Date(this.timeslots[0].window.start_time).getHours();
      const endHour = new Date(this.timeslots[0].window.end_time).getHours();

      return (endHour - startHour) === 0;
    },
    windowsAvailable() {
      return this.windows.some((window) => window.available);
    },
  },
  watch: {
    windows(windows) {
      this.selectWindow(windows.find((window) => window.available) || null);
      this.showDates = false;
      this.$nextTick(function rebuildSlider() {
        this.showDates = true;
      });
    },
    selectedWindow(window) {
      this.selectedDate = (window || this.windows[0])
        ? (window || this.windows[0]).start_time.toDateString()
        : null;
    },
    timeslots() {
      this.showTimes = false;
      this.$nextTick(function rebuildSlider() {
        this.showTimes = true;
      });
    },
  },
  methods: {
    selectDate(date) {
      this.selectedDate = date;
      const dateWindows = this.times[date].map(({ window }) => window);
      this.selectWindow(dateWindows.find((window) => window.available) || null);
    },
    selectWindow(selectedWindow) {
      this.$emit('select-window', selectedWindow);
    },
  },
};
