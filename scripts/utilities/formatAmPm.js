/**
 * Format a time string with AM/PM
 *
 * @param {string} timeString - Time in HH:mm format
 * @returns {string} Time with AM/PM
 */
export default (timeString) => {
  const times = timeString.split(':');
  const hour = parseInt(times[0], 10);
  const ampmOutput = [];

  ampmOutput.push(hour % 12 || 12);

  if (parseInt(times[1], 10) > 0) {
    ampmOutput.push(':', times[1]);
  }

  ampmOutput.push(hour < 12 || hour === 24 ? 'AM' : 'PM');

  return ampmOutput.join('');
};
