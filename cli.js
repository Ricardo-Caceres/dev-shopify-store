/* eslint-disable */

const themeKit = require('@shopify/themekit');
const webpack = require('webpack');
const minimist = require('minimist');
const { promisify } = require('util');
const chalk = require('chalk');
const path = require('path');
const fs = require('fs');
const pa11y = require('pa11y');
const htmlReporter = require('pa11y-reporter-html');
const psi = require('psi');
const branchName = require('current-git-branch');
const notifier = require('node-notifier');
const themeConfig = require('config-yml');
const packageName = require('./package.json').name;

const compiler = webpack(require('./webpack.config.js'));

const runAsync = promisify(compiler.run);
const runWebpack = () => runAsync.call(compiler);
const argv = minimist(process.argv.slice(2));
const themekitEnv = argv.env || argv.e || 'development';
const cypress = require('cypress')

// Color coded logging
const log = (string) => { console.log(string); };
const logOk = (string) => { console.log(`\n${chalk.black.bgGreen(' success ')}  ${chalk.green(string)}\n`); };
const logError = (string) => { console.log(`\n${chalk.black.bgRed(' error ')}  ${chalk.red(string)}\n`); };
const logNotice = (string, title = ' info ') => { console.log(`\n${chalk.bgMagenta( title )} ${chalk.magenta(string)}\n`); };

const notifyBuildFailed = (message) => {
  notifier.notify(
    {
      title: 'Build Failed',
      message,
      sound: true,
    },
  );
};

const notifyUpload = (message) => {
  notifier.notify(
    {
      title: 'Build Deployed',
      message,
      sound: true,
    },
  );
};

const themekitCommand = (command, options = {}) => themeKit.command(command, {
  env: themekitEnv,
  config: path.resolve('config.yml'),
  ...options
}, {
  cwd: path.resolve(__dirname, 'dist'),
  logLevel: 'error',
});

const getThemeName = () => {
  const argName = argv._[1];
  const name = argName || branchName();
  let currentDate = new Date().toISOString().split('T')[0].replace(/-/g, '');
  return `${name} - ${currentDate}`;
};

const watchErrors = (err, stats) => {
  if (stats.hasErrors()) {
    const info = stats.toJson();
    for (const idx in info.errors) {
      logError(info.errors[idx]);
    }

    const errMessage = `There are ${info.errors.length} error(s) in the build.`;
    logError(`${errMessage}`);
    notifyBuildFailed(errMessage);
  }
};

(async () => {
  try {
    const previewUrl = `https://${themeConfig[themekitEnv].store}?_ab=0&_fd=0&_sc=1&pb=0&preview_theme_id=${themeConfig[themekitEnv].theme_id}`;

    switch (argv._[0]) {
      case 'build':
        await runWebpack();
        break;
      case 'create':
        await runWebpack();

        const themeName = getThemeName();
        logNotice(`Creating "${themeName}"`);

        try {
          await themekitCommand('new', { name: `${themeName}` });
          notifyUpload('themekit uploaded files to new theme');
        } catch (ex) {
          logError('themekit failed to upload one or more files to new theme, details are mentioned above');
        }
        logOk('Theme Created');
        break;
      case 'deploy':
        await runWebpack();
        try {
          await themekitCommand('deploy');
          notifyUpload('themekit uploaded files');
        } catch (ex) {
          logError('themekit failed to upload one or more files, details are mentioned above');
        }
        logOk('complete');
        break;
      case 'watch':
        compiler.watch({}, watchErrors);
        themekitCommand('watch');
        break;
      case 'start':
        await runWebpack();
        try {
          await themekitCommand('deploy');
          notifyUpload('themekit uploaded files');
        } catch (ex) {
          logError('themekit failed to upload one or more files, details are mentioned above');
        }

        // start webpack watch and themekit watch in parallel
        compiler.watch({}, watchErrors);
        themekitCommand('watch');
        themekitCommand('open');
        break;
      case 'psi':
        logNotice(`Running Page Speed Insights for ${chalk.green.bold(packageName)} \n${previewUrl}\n`);
        // Supply options to PSI and get back speed
        const { data } = await psi(previewUrl, {
          nokey: 'true',
          strategy: 'desktop',
        });

        logNotice('Speed score', data.lighthouseResult.categories.performance.score);

        fs.writeFile('reports/page-speed-insights-report.json', JSON.stringify(data), (err) => {
          if (err) throw err;
          logOk('Page Speed Insights report saved!');
        });
        break;
      case 'pa11y':
          logNotice(`Running pa11y on ${chalk.green.bold(packageName)} \n${previewUrl}\n`);
          const pa11yReport = await pa11y(previewUrl);
          log(pa11yReport);

          pa11y(previewUrl).then(async results => {
              // Returns a string with the results formatted as HTML
              const htmlResults = await htmlReporter.results(results);

              fs.writeFile('reports/pa11y-report.html', htmlResults, (err) => {
                if (err) throw err;
                logOk('Pa11y report saved!');
              });
          });
        break;
      case 'cypress-unit-test':
        logNotice(`Running Cypress unit tests with preview URL: ${previewUrl}`);

        cypress.run({
          reporter: 'junit',
          browser: 'chrome',
          config: {
            baseUrl: `${previewUrl}`
          },
          env: {
            cart_url: '/cart',
          },
        })
        .then(result => {
          if(result.failures) {
            logError("Could not run tests");
            logError(result.error)
            process.exit(result.failures)
          }

          process.exit(result.totalFailed)
        })
        .catch(err => {
          logError(err.message);
          process.exit(1);
        })
        break;
      default:
        logError('command not given');
    }
  } catch (ex) {
    logError(ex);
  }
})();
