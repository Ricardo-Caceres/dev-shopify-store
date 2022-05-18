/**
 * Checks if a given date is expired based on a future date
 *
 * @param {number} currentDate - The starting date in ms
 * @param {number} futureDate - The expiry date in ms
 * @param {number} [expiryPeriod] - Trigger expiration when within period to futureDate in ms
 * @returns {boolean} - True if date is expired, false otherwise
 */
export default (currentDate, futureDate, expiryPeriod) => {
  let dateExpired = futureDate - currentDate > 0;

  if (expiryPeriod) dateExpired = (futureDate - currentDate) <= expiryPeriod;

  return dateExpired;
};
