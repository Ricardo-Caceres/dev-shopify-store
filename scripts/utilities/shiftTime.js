/**
 * Get the equivalent local time for a time in 'America/New_York'.
 * Times coming from wildfox are in EST, but are intended to be
 * applicable to all timezones. For example '9am' is always '9am'
 * regardless of your timezone.
 *
 * @param {Date} date - Original date
 * @param {string} timeZone - Override default timezone
 * @returns {Date} - Shifted date
 */
const shiftTime = (date, timeZone = 'America/New_York') => new Date(
  new Date(date).toLocaleString('en-US', { timeZone }),
);

/**
 * Get the equivalent time for a time in the browser's timezone, in
 * another timezone. For example, take a time that renders as '3pm'
 * in your browser and get the date object for '3pm' but in another
 * timezone.
 *
 * @param {Date} date - Original date
 * @param {string} timeZone - Override the default IANA timezone of 'America/New_York'
 * @returns {Date} - The unshifted date
 */
const unshiftTime = (date, timeZone = 'America/New_York') => {
  const originDate = new Date(date);
  const timeZoneName = originDate.toLocaleString('en-US', { timeZone, timeZoneName: 'short' }).split(/ /)[3];

  return new Date(`${originDate.toLocaleString('en-US')} ${timeZoneName}`);
};

export {
  shiftTime,
  unshiftTime,
};
