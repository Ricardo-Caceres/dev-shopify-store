/* eslint-disable import/no-extraneous-dependencies */
const themeKit = require('@shopify/themekit');
const webpack = require('webpack');
const minimist = require('minimist');
const { promisify } = require('util');
const chalk = require('chalk');
const path = require('path');
const fetch = require('node-fetch');

const compiler = webpack(require('./webpack.config.js'));

const runAsync = promisify(compiler.run);
const runWebpack = () => runAsync.call(compiler);
const argv = minimist(process.argv.slice(2));

// eslint-disable-next-line no-console
const log = (string) => { console.log(string); };
// eslint-disable-next-line no-console
const logError = (string) => { console.log(`\n${chalk.black.bgRed(' error ')}  ${chalk.red(string)}\n`); };

const {
  p: PASSWORD, s: STORE, n: THEME_NAME, k: KEY,
} = argv;
const THEMES_URL = `https://${STORE}/admin/api/2022-04/themes.json`;

// Headers to authenticate Shopify requests
const SHOPIFY_AUTH_HEADERS = {
  Authorization: `Basic ${Buffer.from(`${KEY}:${PASSWORD}`).toString('base64')}`,
  'Content-Type': 'application/json',
};

/**
 * Get a Shopify theme object by name
 *
 * @param {string} name - Theme name
 * @returns {object} - The theme object
 */
const getThemeByName = async (name) => {
  const response = await fetch(THEMES_URL, {
    method: 'GET',
    headers: SHOPIFY_AUTH_HEADERS,
  });
  const themes = await response.json();

  return themes.themes.find((x) => x.name === name);
};

/**
 * Create a theme by name
 *
 * @param {string} name - Theme name
 * @returns {object} - The created theme object
 */
const createTheme = async (name) => {
  const response = await fetch(THEMES_URL, {
    method: 'POST',
    headers: SHOPIFY_AUTH_HEADERS,
    body: JSON.stringify({
      theme: {
        name,
      },
    }),
  });

  const createdTheme = await response.json();

  if (createdTheme.errors) {
    throw JSON.stringify(createdTheme.errors);
  }

  return createdTheme.theme;
};

/**
 * Deletes a theme based on its id
 *
 * @param {string} id - Theme id
 */
const deleteTheme = async (id) => {
  await fetch(`https://${STORE}/admin/api/2021-01/themes/${id}.json`, {
    method: 'DELETE',
    headers: SHOPIFY_AUTH_HEADERS,
  });
};

(async () => {
  try {
    switch (argv._[0]) {
      /**
       * Deploys the current code to a theme with
       * the requests name
       */
      case 'preview-theme': {
        // Get a theme by name
        let theme = await getThemeByName(THEME_NAME);

        // If the theme doesn't exist, create it
        if (!theme) {
          try {
            theme = await createTheme(THEME_NAME);
          } catch (err) {
            log(`::error::${err}`);
            process.exit(1);
            return;
          }
        }

        // Set the theme id to as an output as per the Github Action syntax
        // The theme id can now be used by other Actions
        log(`::set-output name=theme_id::${theme.id}`);

        // Build the theme code
        await runWebpack();

        /**
         * Deploy section and layout files first as themekit seems to error out
         * as it does not seem to deploy the files in the correct order.
         */
        await themeKit.command('deploy', {
          PASSWORD,
          STORE,
          themeid: theme.id,
          files: [
            'sections/',
            'layout/',
          ],
        }, {
          cwd: path.resolve(__dirname, 'dist'),
          logLevel: 'error',
        });

        // Deploy the code to the theme
        await themeKit.command('deploy', {
          PASSWORD,
          STORE,
          themeid: theme.id,
        }, {
          cwd: path.resolve(__dirname, 'dist'),
          logLevel: 'error',
        });

        process.exit(0);
        break;
      }
      /**
       * Deletes a theme with the requested name
       */
      case 'delete-theme': {
        // Get the theme by name
        const theme = await getThemeByName(THEME_NAME);

        if (!theme) {
          log('::error::Theme not found');
          process.exit(0);
          break;
        }

        // Delete the theme
        await deleteTheme(theme.id);
        process.exit(0);
        break;
      }
      default:
        logError('command not given');
    }
  } catch (ex) {
    logError(ex);
  }
})();
