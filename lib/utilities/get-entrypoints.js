const getLayoutEntrypoints = require('./get-layout-entrypoints');
const getTemplateEntrypoints = require('./get-template-entrypoints');

module.exports = (settings) => {
  const layouts = getLayoutEntrypoints(settings);
  const templates = getTemplateEntrypoints(settings);

  // Add the initial entrypoints for each unique layout
  const entrypoints = {...layouts};

  for (const [template, entry] of Object.entries(templates)) {
    // Get the list of layouts this template uses.
    // If there are none, default to the 'theme' layout
    let templateLayouts = settings.templateLayouts[template];

    if (!templateLayouts || !templateLayouts.length) {
      templateLayouts = ['theme'];
    }

    // Add the layout,template pairs to the entrypoints.
    // If the template doesn't have its own js file entry point,
    // it will just have the layout.
    templateLayouts.forEach(layout => {
      entrypoints[`${layout}.${template}`] = entry ? [layouts[layout], entry] : layouts[layout]
    });
  }

  return entrypoints;
}
