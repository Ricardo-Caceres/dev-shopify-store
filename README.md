# Foxpad ![Build](https://github.com/diffagency/foxpad/workflows/Lint/badge.svg)

## Table of Contents
1. [Setup](#setup)
   * [Dependencies](#dependencies)
   * [Themekit](#themekit)
2. [Getting Started](#getting-started)
   * [Webpack](#webpack)
3. [Commands](#commands)
4. [Bundle Analyzer](#bundle-analyzer)
5. [Lighthouse Report](#lighthouse-report-ci)
6. [Accessibility test](#accessibility-test)
7. [Linters](#linters)
8. [Release Drafter](#release-drafter)
9. [Contribute](#contribute)

## Setup

### Dependencies
Install project related dependencies

```
npm install
```

### Themekit

1. [Follow these instructions to get API access](https://shopify.github.io/themekit/#get-api-access)
2. Create a `config.yml` in root folder with the following properties:

```
development:
  password: <your_private_app_api_password>
  theme_id: <a_theme_id_in_online_store>
  store: <your_myshopify.com_domain>
```

## Getting Started

### Webpack
Webpack will generate the following snippets that need to be rendered in Layout files

```
{% render 'script-tags' %}
{% render 'style-tags' %}
```
The layout has to be specified when including the snippet like so
```
# theme.liquid
{%- render 'style-tags', layout: 'theme' -%}
```

#### Entry Points

All JavaScript files in the `scripts/layout` and `scripts/templates` directories as entry points for Webpack. An entry point must be created for each liquid layout, template file, and alternate templates. A Sass file for each template and layout should also be added to `styles/layout` and `styles/templates`. These Sass files should be imported in each JavaScript entry file.

* Layout bundles are the main entry points
* Template bundles are secondary entry points

For more information see Webpack [documentation](https://webpack.js.org/concepts/entry-points/)


#### Output Files

Webpack will generate a JavaScript file for each template and layout file in the bundles directory. The CSS files imported in each bundle entry file will also generate CSS files. Webpack will add all output files to `dist/assets` along with sourcemaps if building in `development` mode. 

```
filename: scripts/templates/collection.js
creates file: assets/template.collection.js
```
The following will be auto-generated in the `script-tags` snippet
```
{%- if template == 'collection' -%}
  <script src="{{ 'template.collection.js' | asset_url }}" defer="defer"></script>
{%- else -%}
  <link rel="prefetch" href="{{ 'template.collection.js' | asset_url }}" as="script">
{%- endif -%}
```
The CSS equivalent will also be auto-generated in the `style-tags` snippet

#### Example Project file structure

```
└── src
   └── scripts
   │   ├── layout
   │   │   ├── checkout.js
   │   │   └── theme.js
   │   └── templates
   │       └── customers
   │       │   ├── account.js
   │       │   └── login.js
   │       ├── collection.js
   │       ├── index.js    
   │       └── product.js
   ├── layout
   │   ├── checkout.liquid
   │   └── theme.liquid
   └── templates
       ├── collection.liquid
       ├── index.liquid
       └── product.liquid
```

## Commands
The following is a list of all available commands:

- [build](#build)
- [deploy](#deploy)
- [watch](#watch)
- [start](#start)
- [theme:create](#themecreate)

### build
```
npm run build
```
Builds a development version of the theme by compiling the files into the `dist` folder. This build includes sourcemaps for Sass and JavaScript files

```
npm run build:prod
```
Builds a production-ready version of the theme by compiling the files into the `dist` folder. This build is minified and does not include sourcemaps.

### watch
```
npm run watch
```
Compiles theme files as they are saved into a `dist` directory and uploads them your `development` theme

| Flag     | Description |
| ---------|-------------|
| `-- -e`  | Setting `npm run watch -- -e bugfix` would use the `bugfix` theme in your config.yml |

### deploy
```
npm run deploy
```
Generates a development build and uploads the `dist` folder to the `development` theme.

```
npm run deploy:prod
``` 
Sets process.env to `production`, generates production-ready build, and uploads the `dist` folder to the `development` theme.

| Flag     | Description |
| ---------|-------------|
| `-- -e`  | Setting `npm run deploy -- -e bugfix` would use the `bugfix` theme in your config.yml |

### start
```
npm run start
```
Compiles theme files into a `dist` directory, uploads these files to your `development` theme and finally watches theme files for changes.

Shorthand version: `npm start`

| Flag     | Description |
| ---------|-------------|
| `-- -e`  | Setting `npm run start -- -e bugfix` would use the `bugfix` theme in your config.yml |

### theme:create
```
npm run theme:create
```
Generates a development build and uploads the `dist` folder to a new theme.

```
npm run theme:create:prod
``` 
Sets process.env to `production`, generates production-ready build, and uploads the `dist` folder to a new theme.

⚠️ Running this command without the environment flag will overwite your `development` `theme_id` in `config.yml`

| Examples     | Description |
| ---------|-------------|
| `npm run theme:create`  | Creates theme with current branch name and appends today's date |
| `npm run theme:create Theme`  | Creates theme named `Theme` and appends today's date |
| `npm run theme:create "My Theme"`  | Creates theme named `My Theme` and appends today's date |

| Flag     | Description |
| ---------|-------------|
| `-- -e`  | Setting `npm run theme:create Theme -- -e bugfix` will overwrite your `theme_id` for `bugfix` in your config.yml |


## Bundle Analyzer
```
npm run analyze
```

Analyzes the bundles that webpack created. This tool creates a visual mapping of modules
included in a JS bundle.

The reports can be found in `reports/bundle-report.html` and `stats.json`

## Lighthouse Report CI
```
npm run psi
```

Generates a page speed insights report using Lighthouse. The report can be found in `reports/page-speed-insights-report.json`

## Accessibility test
```
npm run test:accessibility
```

Generates a Pa11y report. The report can be found in `reports/pa11y-report.html`


## Linters

- `npm run lint` to scaffold your webapp
- `npm run lint:fix` to preview and watch for changes
- `npm run lint:scripts` Analyzes all JavaScript files using ESLint and outputs errors to the console
- `npm run lint:fix-scripts` Attempts to automatically fix JavaScript issues
- `npm run lint:styles` Analyzes all SCSS/CSS files using Stylelint and outputs errors to the console
- `npm run lint:fix-styles` Attempts to automatically fix SCSS / CSS issues
- `npm run lint:locales` This will look for missing locales inside `dist`

## Release drafter

Release drafter will draft the next release and produce a changelog using pull requests that are merged into `develop`. 
Pull requests are categorized under `Feature`, `Bug Fixes` and `Maintenance` according to the following labels: 

| Label     | Description |
| ---------|-------------|
| `major`  | Increment MAJOR version |
| `feature`, `enhancement`, `story`  | Increment MINOR version. Adds entry in the changelog under `Feature`  |
| `hotfix`, `bugfix`, `bug`  | Increment PATCH version. Adds entry in the changelog under `Bug Fixes`  |
| `chore`, `dependencies`  | Increment PATCH version. Adds entry in the changelog under `Maintenance`  |
| `skip-changelog`  | Skip changelog entry  |

Note: Pull requests that do not contain any of the previous labels will be added to the changelog and will appear before the aforementioned categories.

## Contribute

See the [contributing docs](CONTRIBUTING.md).
