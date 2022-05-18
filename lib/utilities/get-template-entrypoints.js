const fs = require('fs');
const path = require('path');

const VALID_LIQUID_TEMPLATES = [
  '404',
  'article',
  'blog',
  'cart',
  'collection',
  'account',
  'activate_account',
  'addresses',
  'login',
  'order',
  'register',
  'reset_password',
  'gift_card',
  'index',
  'list-collections',
  'page',
  'password',
  'product',
  'search',
];

function isValidTemplate(filename) {
  return VALID_LIQUID_TEMPLATES.some((template) => filename === template || filename.startsWith(`${template}.`));;
}

module.exports = (settings) => {
  const templates = {};

  // Populate the list of template files
  fs.readdirSync(settings.theme.src.templates).forEach((file) => {
    const { name } = path.parse(file);
    const jsFile = path.join(
      settings.theme.src.scripts,
      'templates',
      `${name}.js`,
    );

    if (isValidTemplate(name)) {
      templates[name] = fs.existsSync(jsFile) ? jsFile : null;
    }
  });

  // Add the customer template files
  fs.readdirSync(settings.theme.src.customers).forEach((file) => {
    const name = `${path.parse(file).name}`;
    const jsFile = path.join(
        settings.theme.src.scripts,
        'templates',
        'customers',
        `${name}.js`,
    );

    if (isValidTemplate(name)) {
      templates[`customers@${name}`] = fs.existsSync(jsFile) ? jsFile : null;
    }
  });

  return templates;
};
