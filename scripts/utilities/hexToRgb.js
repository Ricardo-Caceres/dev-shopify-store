/**
 * Converts a hexadecimal colour to an RGB colour.
 * Separates the hex values into channels and multiplies by 16 to get the RGB channel value
 *
 * @param {string} hexadecimalValue - the hexadecimal value to convert
 * @returns {Array} rgb - array of RGB channel values
 */

const hexToRgb = (hexadecimalValue) => {
  const hexadecimalFormatted = hexadecimalValue.replace('#', '');
  let channelValues = [];

  if (hexadecimalFormatted.length === 3) {
    channelValues = hexadecimalFormatted.split('').map((x) => x + x);
  } else {
    for (let i = 0; i < 3; i += 1) {
      channelValues[i] = hexadecimalFormatted.slice(i * 2, i * 2 + 2);
    }
  }

  const rgb = channelValues.map((channel) => parseInt(channel, 16));

  return rgb;
};

/**
 * Converts an RGB colour to a hexadecimal colour.
 * Processes the array of RGB colour values and generates the corresponding hexadecimal value
 *
 * @param {Array} rgb - array of RGB channel values
 * @returns {string} hexadecimalValue - the hexadecimal value
 */

const rgbaToString = (rgb, alpha = 0) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;

export {
  hexToRgb,
  rgbaToString,
};
