/**
 * Takes an array of templates and outputs a comparison chain.
 * Note that an empty string refers to the blank template.
 * For example:
 * ['collection', 'product', ''] => template == 'collection' or template == 'product' or template == blank
 *
 * @param {[String]} templates - Liquid template names
 * @returns {String} A condition chain to compare the current template to the template object
 */
module.exports = (templates) => {
  return templates.map(template => {
    if (!template) {
      return 'template == blank ';
    }

    return `template == '${template}'`
  }).join(' or ');
}
