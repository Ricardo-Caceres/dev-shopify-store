
// =========================================
// VARIABLES
// =========================================

// ------------------------------
//  Modules
// ------------------------------

const argv = require('yargs').argv;
const autoprefixer = require('gulp-autoprefixer');
const babel = require('gulp-babel');
const browserSync = require('browser-sync').create();
const concat = require('gulp-concat');
const del = require('del');
const fs = require('fs');
const gulp = require('gulp');
const gulpUtil = require('gulp-util');
const include = require('gulp-include');
const jsdoc = require('gulp-jsdoc3');
const jsyaml = require('js-yaml');
const notifier = require('node-notifier');
const pump = require('pump');
const rename = require('gulp-rename');
const replace = require('gulp-replace');
const sass = require('gulp-sass');
const spawn = require('child_process').spawn;
const stripCssComments = require('gulp-strip-css-comments');
const template = require('gulp-md-template');
const uglify = require('gulp-uglify');
const webpack = require('webpack-stream');

// ------------------------------
//  Default Values
// ------------------------------

const themeName = 'development';

// ------------------------------
//  File Globs
// ------------------------------

const glob_theme = ['./+(assets|layout|config|sections|snippets|templates|locales)/**'];

const glob_styles_theme = ['styles/**/*.scss'];

const glob_scripts_vendors = 'scripts/vendors/*.js';
const glob_scripts_theme = ['scripts/**/*.js', '!' + glob_scripts_vendors];

const glob_jsdocs = ['scripts/README.md'].concat(glob_scripts_theme);

// ------------------------------
//  Path Names
// ------------------------------

const path_kssNode = 'node ./node_modules/kss/bin/kss ';
const logo = __dirname + '/documentation/config/img/logo.png';
const argument_config = './foxpad-config.json';

// ------------------------------
//  Compiled File Names
// ------------------------------

const file_styles_theme = 'css_theme.css';

const file_scripts_theme = 'js_theme.js';
const file_scripts_vendors = 'js_vendors.js';

// ------------------------------
//  Initial command options
// ------------------------------

// Load configurations specified by the user in the config file
let file_config;
try {
  file_config = require(argument_config);
} catch(e) {
  file_config = {};
}

// Default options
const default_options = {
  dev: false, // Include dev files into compiled output
  env: 'development', // Environment to upload to from config.yml
  quiet: false, // Show system notifications
  overwrite: false, // Force themekit upload
  all: false // Upload all files to Shopify
};

// Overwrite defaults with options from the config file, and overwrite those with command line arguments
const options = Object.assign({}, default_options, file_config, argv);

const notify = function(title, message) {
  if (!options.quiet) {
    // Show a popup that uploading is complete
    notifier.notify({
      title: title || '',
      message: message || '',
      icon: logo
    });
  }
}

// =========================================
//  TASKS
// =========================================

// ------------------------------
//  Task: Compile: Styles: Theme
// ------------------------------
// Compile theme styles.

gulp.task('compile:styles:theme', function() {
  // If compiling dev, add development styles
  const file_tasks = options.dev ?
    [
      // @(development) notation to avoid task fail with no development file
      gulp.src(['styles/theme.scss', 'styles/@(development).scss']),
      concat('theme_dev.scss')
    ] :
    [
      gulp.src('styles/theme.scss')
    ];

  return pump(
    [
      ...file_tasks,
      sass({ outputStyle: 'compact' }).on('error', sass.logError),
      autoprefixer({
        browsers: ['last 2 versions'],
        cascade: false
      }),
      // remove the extra set of quotations used for escaping the liquid string
      replace('"{{', '{{'),
      replace('"{%', '{%'),
      replace('}}"', '}}'),
      replace('%}"', '%}'),
      stripCssComments({ preserve: false }),
      rename(file_styles_theme),
      gulp.dest('assets/')
    ]
  );
});

// Compile the checkout.scss file which should include all
gulp.task('compile:styles:checkout', function (cb) {
  pump([
    gulp.src('styles/checkout.scss'),
    sass.sync().on('error', sass.logError),
    autoprefixer({
      browsers: ['last 2 versions', 'ie >= 11'],
      cascade: false
    }),
    rename('css_checkout.css.liquid'),
    gulp.dest('assets/')
  ], cb);
});

// ------------------------------
//  Task: Compile: Styles
// ------------------------------
// Compile theme styles.

gulp.task('compile:styles', gulp.series('compile:styles:theme', 'compile:styles:checkout'));

// ------------------------------
//  Task: Compile: Scripts: Vendors
// ------------------------------
// Compile vendor scripts.

gulp.task('compile:scripts:vendors', function() {
  return pump(
    [
      gulp.src('scripts/vendors.js'),
      include(),
      rename(file_scripts_vendors),
      gulp.dest('assets/')
    ]
  );
});

// ------------------------------
//  Task: Compile: Scripts: Theme
// ------------------------------
// Compile theme scripts.

gulp.task('compile:scripts:theme', function() {
  // If compiling dev, add development scripts
  const file_tasks = options.dev ?
    [
      // @(development) notation to avoid task fail with no development file
      gulp.src(['scripts/theme.js', 'scripts/@(development).js']),
      concat('scripts_dev.js')
    ] :
    [
      gulp.src('scripts/theme.js')
    ];

  return pump(
    [
      ...file_tasks,
      include(),
      babel({
        'presets': [
          ['@babel/env', {
            'targets': {
              'browsers': ['last 2 versions', 'ie >= 11']
            }
          }]
        ]
      }),
      rename(file_scripts_theme),
      gulp.dest('assets/')
    ]
  );
});

// Compile the checkout.js file which should include all
// required javascript files
gulp.task('compile:scripts:webpack', function (cb) {
  pump([
    gulp.src('scripts/entry.js'),
    webpack(require('./webpack.config.js')),
    gulp.dest('assets/')
  ], cb);
});

// Compile the checkout.js file which should include all
// required javascript files
gulp.task('compile:scripts:checkout', function (cb) {
  pump([
    gulp.src('scripts/checkout.js'),
    include(),
    babel({
      'presets': [
        ['@babel/env', {
          'targets': {
            'browsers': ['last 2 versions', 'ie >= 11']
          }
        }]
      ]
    }),
    rename('js_checkout.js'),
    gulp.dest('assets/')
  ], cb);
});
// ------------------------------
//  Task: Compile: Scripts
// ------------------------------
// Compile theme and vendor scripts.

gulp.task('compile:scripts', gulp.series('compile:scripts:vendors', 'compile:scripts:theme', 'compile:scripts:webpack', 'compile:scripts:checkout'));

// ------------------------------
//  Task: Compile
// ------------------------------
// Compile script and style files.

gulp.task('compile', gulp.series('compile:styles', 'compile:scripts'));

// ------------------------------
//  Task: Minify: Scripts
// ------------------------------
// Minify the built script file.

gulp.task('minify:scripts', function() {
  return pump([
    gulp.src(`assets/${file_scripts_theme}`),
    uglify(),
    gulp.dest('assets/')
  ]);
});

// ------------------------------
//  Task: Minify
// ------------------------------
// Minify script and style files.

gulp.task('minify', gulp.series('minify:scripts'));

// ------------------------------
//  Task: Clean: Config-dir
// ------------------------------
// Deletes any files that are in the config/ directory (excluding files in subfolders) if the store uses format property in config.yml

gulp.task('clean:config-dir', function(cb) {
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat){
    del('config/settings_data.json').then(cb);
  }
  else {
    cb();
  }
});

// ------------------------------
//  Task: Clean: Locales-dir
// ------------------------------
// Deletes any files that are in the locales/ directory (excluding files in subfolders) if the store uses format property in config.yml

gulp.task('clean:locales-dir', function(cb) {
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat){
    del(['locales/*.json']).then(cb);
  }
  else {
    cb();
  }
});

// ------------------------------
//  Task: Clean: Config-subdir
// ------------------------------
// Deletes any files that are in the config/ subdirectories if the store uses format property in config.yml

gulp.task('clean:config-subdir', function(cb) {
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat){
    del('config/' + themeFormat + '/*.json').then(cb);
  }
  else {
    cb();
  }
});

// ------------------------------
//  Task: Clean: Locales-subdir
// ------------------------------
// Deletes any files that are in the locales/ subdirectories if the store uses format property in config.yml

gulp.task('clean:locales-subdir', function(cb) {
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat){
    del(['locales/' + themeFormat + '/*.json']).then(cb);
  }
  else {
    cb();
  }
});

// ------------------------------
//  Task: Copy-out: Config
// ------------------------------
// Copies the settings_data.json file from the appropriate config/ subfolder, and pastes it in the config/ main directory to later be deployed.
// This task does nothing if the store does not have a format property specified in the config.yml.

gulp.task('copy-out:config', function(cb){
  let file_tasks = false;
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat) {
    file_tasks = fs.existsSync('config/' + themeFormat) ? gulp.src('config/' + themeFormat + '/settings_data.json') : false;

    if (file_tasks) {
      pump([
          file_tasks,
          gulp.dest('config/')
      ], cb());
    }
    else {
      throw new gulpUtil.PluginError({
        plugin: 'copy-out:config',
        message: 'The file path \"config/' + themeFormat + '/...\" does not exist. Make sure the content of the format property in config.yml matches the path name for the settings file.'
      });
    }
  }

  else {
    cb();
  }
});

// ------------------------------
//  Task: Copy-out: Locales
// ------------------------------
// Copies all the files from the appropriate locales/ subfolder, and pastes them in the locales/ main directory to later be deployed.
// This task does nothing if the store does not have a format property specified in the config.yml.

gulp.task('copy-out:locales', function(cb){
  let file_tasks = false;
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat) {
    file_tasks = fs.existsSync('locales/' + themeFormat) ? gulp.src(['locales/' + themeFormat + '/*']) : false;

    if (file_tasks) {
      pump([
          file_tasks,
          gulp.dest('locales/')
      ], cb());
    }
    else {
      throw new gulpUtil.PluginError({
        plugin: 'copy-out:locales',
        message: 'The file path \"locales/' + themeFormat + '/...\" does not exist. Make sure the content of the format property in config.yml matches the path name for the settings file.'
      });
    }
  }

  else {
    cb();
  }
});

// ------------------------------
//  Task: Sync-out:config
// ------------------------------
// Inserts the corresponding settings_data.json file in the config/ main directory based on theme's specified format

gulp.task('sync-out:config', gulp.series('clean:config-dir', 'copy-out:config'));

// ------------------------------
//  Task: Sync-out: Locales
// ------------------------------
// Inserts the corresponding locales files in the locales/ main directory based on theme's specified format

gulp.task('sync-out:locales', gulp.series('clean:locales-dir', 'copy-out:locales'));

// ------------------------------
//  Task: Copy-in: Config
// ------------------------------
// Copies the settings_data.json file from the config/ main directory and pastes it in the appropriate config/ subfolder based on the store downloaded.
// This task does nothing if the downloaded store does not have a format property specified in the config.yml.

gulp.task('copy-in:config', function(cb) {
  let file_tasks = false;
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat) {
    file_tasks = fs.existsSync('config/' + themeFormat) ? gulp.src('config/settings_data.json') : false;

    if (file_tasks) {
      pump([
          file_tasks,
          gulp.dest('config/' + themeFormat + '/')
      ], cb());
    }
    else {
      throw new gulpUtil.PluginError({
        plugin: 'copy-in:config',
        message: 'The file path \"config/' + themeFormat + '/...\" does not exist. Make sure the content of the format property in config.yml matches the path name for the settings file.'
      });
    }
  }

  else {
    cb();
  }
});

// ------------------------------
//  Task: Copy-in: Locales
// ------------------------------
// Copies all the files from the locales/ main directory and pastes them in the appropriate locales/ subfolder based on the store downloaded.
// This task does nothing if the downloaded store does not have a format property specified in the config.yml.

gulp.task('copy-in:locales', function(cb) {
  let file_tasks = false;
  let themeFormat = getEnvironment().format;  // Checks which format the store is set to, if any. i.e: us, ca, esp...

  if (themeFormat) {
    file_tasks = fs.existsSync('locales/' + themeFormat) ? gulp.src(['locales/*.json']) : false;

    if (file_tasks) {
      pump([
          file_tasks,
          gulp.dest('locales/' + themeFormat + '/')
      ], cb());
    }
    else {
      throw new gulpUtil.PluginError({
        plugin: 'copy-in:locales',
        message: 'The file path \"locales/' + themeFormat + '/...\" does not exist. Make sure the content of the format property in config.yml matches the path name for the settings file.'
      });
    }
  }

  else {
    cb();
  }
});

// ------------------------------
//  Task: Sync-in: Config
// ------------------------------
// Inserts the settings_data.json file from the config/ main directory in the appropriate config/ subdirectory based on store's specified format

gulp.task('sync-in:config', gulp.series('clean:config-subdir', 'copy-in:config', 'clean:config-dir'));

// ------------------------------
//  Task: Sync-in: Locales
// ------------------------------
// Inserts the files from the locales/ main directory in the appropriate locales/ subdirectory based on store's specified format

gulp.task('sync-in:locales', gulp.series('clean:locales-subdir', 'copy-in:locales', 'clean:locales-dir'));

// ------------------------------
//  Task: Download: All
// ------------------------------
// Downloads all the files for the specified store from Shopify

gulp.task('download:all', function() {
  let env = getEnvironment().env;
  return spawn(`theme download --env=${env}`, { stdio: 'inherit', shell: true });
});

// ------------------------------
//  Task: Download
// ------------------------------
// Downloads all the files for the specified store from Shopify and inserts the config/locales files in the appropriate subdirectory based on the
// store's specified format.

/**
 * Reads the environment from input parameters or selects the default.
 * Ensures that the environment variable is in the config file.
 */
function getEnvironment() {
  let themeConfig = jsyaml.safeLoad(fs.readFileSync('config.yml'), 'utf8');
  let env = argv.env || argv.e || themeName;
  let themeSettings = themeConfig[env];

  if (!themeSettings) {
    throw new gulpUtil.PluginError({
      plugin: 'upload',
      message: `Theme settings for config "${env}" does not exist`
    });
  }

  return { ...themeSettings, env }
}

// ------------------------------
//  Task: Upload
// ------------------------------
// Read theme settings from the config.yml and upload files to Shopify.

gulp.task('upload', gulp.series(function(callback) {
  let env = getEnvironment().env;

  let deploy = spawn(`theme deploy --env=${env} ${argv.nodelete ? '--nodelete' : ''}`, { stdio: 'inherit', shell: true });

  deploy.on('close', function() {
    notify(`[${env}] File uploaded`, `Uploaded all file(s) to ${env}`);
    callback();
  });
}));

// ------------------------------
//  Task: Build
// ------------------------------
// Compiles and minifies files.

gulp.task('build', function(cb) {
  if (options.dev) {
    return gulp.series('sync-out:config','sync-out:locales', 'compile')(cb);
  }
  else {
    return gulp.series('sync-out:config','sync-out:locales', 'compile', 'minify')(cb);
  }
});


// ------------------------------
//  Task: Browser Sync
// ------------------------------
// Reload files in browser on change.

gulp.task('browser-sync', function() {
  if (argv.reload) {
    let settings = getEnvironment().settings;

    browserSync.init({
      proxy: `https://${settings.store}?fts=0&preview_theme_id=${settings.theme_id}`
    });
  }
});


// ------------------------------
//  Task: Watch: Compile
// ------------------------------
// Watch task to compile assets.

gulp.task('watch:compile', function() {
  gulp.watch(glob_styles_theme, gulp.series('compile:styles'));
  gulp.watch(glob_scripts_theme, gulp.series('compile:scripts:theme', 'compile:scripts:webpack', 'compile:scripts:checkout'));
  gulp.watch(glob_scripts_vendors, gulp.series('compile:scripts:vendors'));
});

// ------------------------------
//  Task: Watch: Upload
// ------------------------------
// Watch task to uploading assets.

gulp.task('watch:upload', function() {
  let env = getEnvironment().env;

  gulp.watch(glob_theme).on('change', function(file) {
    let deploy = spawn(`theme deploy --env=${env} ${argv.nodelete ? '--nodelete' : ''} ${file}`, { stdio: 'inherit', shell: true });

    deploy.on('close', function() {
      notify(`[${env}] File uploaded`, `${file}`);
      browserSync.reload();
    });
  });
});

// ------------------------------
//  Task: Watch
// ------------------------------
// The main watch task.

gulp.task('watch', gulp.parallel('browser-sync', 'watch:compile', 'watch:upload'));


// ------------------------------
//  Task: Deploy
// ------------------------------
// Build and upload files

gulp.task('deploy', gulp.series('build', 'upload', 'clean:config-dir', 'clean:locales-dir'));


// ------------------------------
//  Task: Start
// ------------------------------
// The main start task, run all build tasks and upload all files to Shopify, then start watching.

gulp.task('start', gulp.series('deploy', 'watch'));


// ------------------------------
//  Task: Document: Scripts
// ------------------------------
// Generate the scripts documentation

gulp.task('document:scripts', function() {
  let config = require('./jsdoc-config.json');

  return gulp.src(glob_jsdocs, { read: false })
    .pipe(jsdoc(config));
});

// ------------------------------
//  Task: Document: Styles
// ------------------------------
// Generate the styles documentation

gulp.task('document:styles', gulp.series(
  function() {
    return pump([
      gulp.src('styles/theme.scss'),
      sass.sync().on('error', sass.logError),
      rename('css_theme.css'),
      gulp.dest('documentation/config/styles')
    ]);
  },
  function() {
    spawn(`${path_kssNode} --config kss-config.json`, { stdio: 'inherit', shell: true });
  }
));

// ------------------------------
//  Task: Document
// ------------------------------
// Generate all documentation

gulp.task('document', gulp.series('document:scripts', 'document:styles',
  function() {
    return pump([
      gulp.src('documentation/config/templates/home.html'),
      template('./'),
      rename('index.html'),
      gulp.dest('documentation')
    ]);
  }
));


// ------------------------------
//  Task: Default
// ------------------------------
// Builds the theme.

gulp.task('default', gulp.series('build'));
