import Vue from 'vue';

const { locales } = window.theme;

const DAYS = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];
const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

Vue.filter('formattedAddress', (address) => {
  const lines = [
    [address.address1],
    [address.address2],
    [address.city, address.province, address.zip],
  ];
  return lines.map(
    (line) => line.filter((value) => value).join(', '),
  ).filter((value) => value).join('<br>');
});

Vue.filter('formattedHours', (hours) => {
  const DAYS_OF_THE_WEEK = DAYS.slice(1).concat(DAYS[0]);
  const unformattedHours = {};
  const formattedHours = [];
  const parseTime = (time) => {
    const unformattedHour = parseInt(time.split(':')[0], 10);
    const hour = (unformattedHour !== 12) ? unformattedHour % 12 : unformattedHour;
    let min = time.split(':')[1];
    min = (min === '00') ? '' : `:${min}`;
    const meridian = (unformattedHour % 24 < 12) ? 'AM' : 'PM';

    return `${hour}${min}${meridian}`;
  };

  // Sunday pushed to the end of the array
  if (hours[0].day === 'Domingo') {
    hours.push(hours.shift());
  }

  hours.forEach((dayOfWeek) => {
    if (!dayOfWeek.day) {
      return;
    }
    const open = dayOfWeek.start_time;
    const close = dayOfWeek.end_time;
    const { day } = dayOfWeek;
    const openHour = parseTime(open, 10);
    const closeHour = parseTime(close, 10);
    const todaysHours = `${openHour} - ${closeHour}`;

    unformattedHours[todaysHours] = unformattedHours[todaysHours] || [];
    unformattedHours[todaysHours].push(day);
  });

  Object.keys(unformattedHours).forEach((key) => {
    const days = unformattedHours[key];
    let formattedTime = '';
    let daysCombo = 0;
    let lastComboDay;

    DAYS_OF_THE_WEEK.forEach((day, index) => {
      const formattedDay = day.slice(0, 3);

      if (days.indexOf(day) > -1 && (index + 1) !== DAYS_OF_THE_WEEK.length) {
        if (daysCombo > 0) {
          lastComboDay = formattedDay;
        } else {
          formattedTime += ((formattedTime.length) ? ', ' : '') + formattedDay;
        }

        daysCombo += 1;
      } else {
        // Add the last day if Sunday
        if ((index + 1) === DAYS_OF_THE_WEEK.length) {
          lastComboDay = formattedDay;
        }

        if (daysCombo > 2) {
          formattedTime += ` - ${lastComboDay}`;
        } else if (daysCombo > 1) {
          formattedTime += `, ${lastComboDay}`;
        }

        daysCombo = 0;
      }
    });

    formattedTime += `: ${key}`;
    formattedHours.push(formattedTime);
  });

  return formattedHours.join('<br>');
});

Vue.filter('formattedDateTime', (date) => ({
  hours: date.getHours() % 12 || 12,
  minutes: date.getMinutes(),
  meridiem: date.getHours() < 12 ? 'AM' : 'PM',
  date: date.getDate(),
  day: DAYS[date.getDay()],
  month: MONTHS[date.getMonth()],
}));

Vue.filter('pieces', (product) => {
  const quantityUnits = product.quantity_units_pieces.split('-');
  const maxUnits = Number(quantityUnits[quantityUnits.length - 1]);
  // TODO: Verify locales are setup for this.
  let pieces = `${quantityUnits[0]} ${maxUnits === 1 ? locales.product.quantity_unit : locales.product.quantity_units}`;
  if (quantityUnits.length > 1) {
    pieces = `${quantityUnits[0]}-${quantityUnits[1]} ${locales.product.quantity_units}`;
  }

  return pieces;
});
