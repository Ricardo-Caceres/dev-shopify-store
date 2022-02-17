const path = require('path');

const roots = {
  src: path.resolve(__dirname, '..'),
  dist: path.resolve(__dirname, '../dist'),
};

/**
 * A mapping of layouts used by specific templates.
 * If a layout is not specified for a template, then
 * the layout of 'theme' is assumed.
 *
 * Note that alternate templates are not assumed to
 * use their "default" template's layout.
 * In the case:
 * 'theme.product': [
 *   'product'
 * ]
 * Unless specified, a template 'product.main' would
 * use the 'theme' layout and not the 'theme.product'
 * layout.
 *
 * The same templates can be in multiple layouts to
 * generate an entry point for each layout.
 * For example:
 * {
 *   theme: [
 *     'page.membership'
 *     ...
 *   ],
 *   checkout: [
 *     'page.membership',
 *     ...
 *   ]
 * }
 */
const layoutMap = {
  theme: [
    'account',
    'activate_account',
    'addresses',
    'login',
    'order',
    'register',
    'reset_password',
    '404',
    'article',
    'blog',
    'cart',
    'collection',
    'gift_card',
    'index',
    'list-collections',
    'page',
    'password',
    'product',
    'search',
  ],
  checkout: [
    'page.delivery'
  ]
};

/**
 * Takes a mapping of layouts to templates, and converts it
 * to a mapping of templates to the layouts the use.
 *
 * For example:
 * templateMap:
 * {
 *   theme: [
 *     'product',
 *     'page',
 *     'page.membership'
 *   ],
 *   checkout: [
 *     'page.checkout'
 *     'page.membership'
 *   ]
 * }
 * returns:
 * {
 *   'product': [theme],
 *   'page': [theme],
 *   'page.checkout': [checkout],
 *   'page.membership': [theme, checkout]
 * }
 * @param {Object} templateMap - Templates for each layout
 * @returns {Object} - Layouts for each template
 */
function generateThemeLayouts(templateMap) {
  const templateLayouts = []
  for (const [layout, templates] of Object.entries(templateMap)) {
    templates.forEach(template => {
      if (templateLayouts[template]) {
        templateLayouts[template].push(layout);
      } else {
        templateLayouts[template] = [layout];
      }
    });
  }
  return templateLayouts;
}

function init() {
  return {
    theme: {
      src: {
        assets: path.resolve(roots.src, './assets'),
        config: path.resolve(roots.src, './config'),
        scripts: path.resolve(roots.src, './scripts'),
        styles: path.resolve(roots.src, './styles'),
        layout: path.resolve(roots.src, './layout'),
        locales: path.resolve(roots.src, './locales'),
        snippets: path.resolve(roots.src, './snippets'),
        templates: path.resolve(roots.src, './templates'),
        customers: path.resolve(roots.src, './templates/customers'),
        sections: path.resolve(roots.src, './sections'),
      },
      dist: {
        assets: path.resolve(roots.dist, './assets'),
        config: path.resolve(roots.dist, './config'),
        scripts: path.resolve(roots.dist, './scripts'),
        styles: path.resolve(roots.dist, './styles'),
        layout: path.resolve(roots.dist, './layout'),
        locales: path.resolve(roots.dist, './locales'),
        snippets: path.resolve(roots.dist, './snippets'),
        templates: path.resolve(roots.dist, './templates'),
        customers: path.resolve(roots.dist, './templates/customers'),
        sections: path.resolve(roots.dist, './sections'),
      },
      roots,
    },
    templateLayouts: generateThemeLayouts(layoutMap),
  };
}
module.exports = {
  init,
};
