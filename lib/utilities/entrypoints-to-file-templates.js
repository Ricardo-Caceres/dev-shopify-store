// Templates that should have their styles async loaded.
const asyncStyleTemplates = ['index', 'product', 'collection'];

/* Create a mapping: layout -> files -> templates: a list of templates that use each file in each layout */
/**
 * Takes a list of compiled Webpack entrypoints and splits them into a mapping of
 * layout to file to template object.
 * The template object has a list of all the templates that use a specified file
 * for the specified layout.
 * The template object has a list of all templates along with a list of templates
 * that should have their styles asynchronously loaded and synchronously loaded.
 * @param {Object} entrypoints - Webpack compiled entrypoints
 */
module.exports = (entrypoints) => {
  const layoutChunkTemplates = {};
  for (const [name, entry] of entrypoints) {
    const [layout, ...templateParts] = name.split('.');
    const template = templateParts.join('.').replace('@', '/');
    layoutChunkTemplates[layout] = layoutChunkTemplates[layout] || {};

    for (const file of entry.getFiles()) {
      layoutChunkTemplates[layout][file] = layoutChunkTemplates[layout][file] || {
        templates: [],
        asyncTemplates: [],
        syncTemplates: [],
      };
      layoutChunkTemplates[layout][file].templates.push(template);

      if (asyncStyleTemplates.includes(template)) {
        layoutChunkTemplates[layout][file].asyncTemplates.push(template);
      } else {
        layoutChunkTemplates[layout][file].syncTemplates.push(template);
      }
    }
  }

  return layoutChunkTemplates;
};
