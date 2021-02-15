(function(theme) {

  Vue.filter('money', (...args) => theme.utils.toMoney(...args));

  Vue.filter('img_url', (...args) => theme.utils.getSizedImageUrl(...args));

  Vue.filter('formattedAddress', (address) => {
    const lines = [
      [address.address1],
      [address.address2],
      [address.city, address.province, address.zip],
    ];
    return lines.map(line => line.filter(value => value).join(', ')).filter(value => value).join('<br>');
  });

  Vue.filter('formattedHours', (hours) => {
    const DAYS_OF_THE_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const DAYS_OF_THE_WEEK_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    let unformatted_hours = {};
    let formatted_hours = [];
    let parseTime = function(time) {
      let unformatted_hour = parseInt(time.split(':')[0]);
      let hour = (unformatted_hour != 12) ? unformatted_hour % 12 : unformatted_hour;
      let min = time.split(':')[1];
      min = (min === '00') ? '' : ':' + min;
      let meridian = (unformatted_hour % 24 < 12) ? 'AM' : 'PM';

      return `${hour}${min}${meridian}`;
    }

    // Sunday pushed to the end of the array
    if (hours[0].day === 'Sunday') {
      hours.push(hours.shift());
    }

    $.each(hours, function(index, day_of_week) {
      if (!day_of_week.day) {
        return;
      }
      let open = day_of_week.start_time;
      let close = day_of_week.end_time;
      let day = day_of_week.day;
      let open_hour = parseTime(open);
      let close_hour = parseTime(close);
      let todays_hours = `${open_hour} - ${close_hour}`;

      unformatted_hours[todays_hours] = unformatted_hours[todays_hours] || [];
      unformatted_hours[todays_hours].push(day);
    });

    $.each(unformatted_hours, function(hours, days) {
      let formatted_time = '';
      let days_combo = 0;
      let last_combo_day;

      $.each(DAYS_OF_THE_WEEK, function(index, day) {
        let formatted_day = DAYS_OF_THE_WEEK_ES[index].slice(0,3);

        if (days.indexOf(day) > -1 && (index + 1) != DAYS_OF_THE_WEEK.length) {
          if (days_combo > 0) {
            last_combo_day = formatted_day;
          } else {
            formatted_time += ((formatted_time.length) ? ', ' : '') + formatted_day;
          }

          ++days_combo;
        } else {
          // Add the last day if Sunday
          if ((index + 1) == DAYS_OF_THE_WEEK.length) {
            last_combo_day = formatted_day;
          }

          if (days_combo > 2) {
            formatted_time += ` - ${last_combo_day}`;
          } else if (days_combo > 1) {
            formatted_time += `, ${last_combo_day}`;
          }

          days_combo = 0;
        }
      });

      formatted_time += `: ${hours}`;
      formatted_hours.push(formatted_time)
    });

    return formatted_hours.join('<br>');
  });

  Vue.filter('formattedDateTime', (date) => {
    const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return {
      hours: date.getHours() % 12 || 12,
      minutes: date.getMinutes(),
      meridiem: date.getHours() < 12 ? 'AM' : 'PM',
      date: date.getDate(),
      day: DAYS[date.getDay()],
      month: MONTHS[date.getMonth()],
    }
  });

  Vue.filter('pieces', (product) => {
    if (!product.quantity_units_pieces) {
      return '';
    }

    const quantity_units = product.quantity_units_pieces.split('-');
    const max_units = quantity_units[quantity_units.length - 1];
    return `${max_units} ${theme.checkout.locales.product[max_units == 1 ? 'quantity_unit' : 'quantity_units']}`;
  });

  Vue.use(window.vuelidate.default);

  const { email, maxLength, minLength, numeric, required } = window.validators;

  const zipRegex = /^[0-9]{5}(?:-[0-9]{4})?$/; // US zip code
  const phoneRegex = /^(\+1[\s-]?)?((\(\d{3}\))|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/; // US phone number
  theme.validationConfig = {
    address: {
      email: { required, email: (value) => {
        return email(value.toLowerCase());
      } },
      firstName: { required },
      lastName: { required },
      address1: { required },
      address2: {},
      city: { required },
      country: { required },
      province: { required },
      zip: {
        required,
        numeric,
        minLength: minLength(5),
        maxLength: maxLength(5),
        format: (value) => zipRegex.test(value),
      },
      phone: {
        required,
        format: (value) => phoneRegex.test(value),
      }
    },
  };

  /**
   * Get the equivalent local time for a time in 'America/New_York'.
   * Times coming from wildfox are in EST, but are intended to be
   * applicable to all timezones. For example '9am' is always '9am'
   * regardless of your timezone.
   * @param {Date} date - Original date
   */
  Vue.filter('shiftTime', (date, timeZone = 'America/New_York') => {
    return new Date(
      new Date(date).toLocaleString('en-US', { timeZone })
    );
  })

})(window.theme);
