// Constants
const PROD = 'production';
const DEV = 'development';

// Libraries
const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const TerserJSPlugin = require('terser-webpack-plugin');
const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const FriendlyErrorsWebpackPlugin = require('friendly-errors-webpack-plugin');
const getTemplateEntrypoints = require('./lib/utilities/get-template-entrypoints');
const getLayoutEntrypoints = require('./lib/utilities/get-layout-entrypoints');
const getEntrypoints = require('./lib/utilities/get-entrypoints');
const templatesToLiquidCheck = require('./lib/utilities/templates-to-liquid');
const entrypointsToLayoutTemplateFiles = require('./lib/utilities/entrypoints-to-file-templates');
const settings = require('./lib/config').init();
const _ = require('lodash/core');

// Variables and settings
const env = process.env.NODE_ENV || DEV;

// Clean files on build but not watch
const cleanDistPlugins = process.env.WATCHING ? [] : [
  new CleanWebpackPlugin({
    cleanOnceBeforeBuildPatterns: [
      settings.theme.roots.dist,
    ],
    cleanAfterEveryBuildPatterns: [
      'assets/scripts/critical*',
    ],
  }),
];

// Setup to switch between prod and dev for minimize plugins
const minimizer = [
  new TerserJSPlugin({
    extractComments: {
      condition: false,
    },
  }),
  new OptimizeCSSAssetsPlugin(),
];

if (env === DEV) {
  minimizer.shift();
}

// Webpack config
module.exports = {
  mode: env,
  devtool: env === DEV ? 'eval-cheap-source-map' : '',
  entry: {
    ...getEntrypoints(settings),
  },
  performance: {
    hints: env === DEV ? 'warning' : 'warning',
    maxAssetSize: 300000, // 300 KB according to Google performance budget
    assetFilter: function assetFilter(assetFilename) {
      // Don't count critical files as they are injected into source
      return !(/\.map$/.test(assetFilename)) && !(/critical\.js$/.test(assetFilename));
    },
  },
  stats: { // Config for terminal stats
    assets: true,
  },
  output: { // Config for JS outputs
    filename: '[name].js',
    path: settings.theme.dist.assets,
    publicPath: '',
    chunkFilename: '[name].chunk.[chunkhash:5].js',
  },
  watchOptions: {
    ignored: /node_modules/,
    aggregateTimeout: 1000,
  },
  optimization: { // Defining more chunks aside from the entry JS points
    minimize: true,
    minimizer,
    splitChunks: {
      chunks: 'all',
      automaticNameDelimiter: '--',
      cacheGroups: {
        criticalStyles: {
          name: 'critical',
          test: /critical(\..*)?\.(sa|sc|c)ss$/,
          chunks: 'initial',
          enforce: true,
        },
        vendors: false
      }
    },
  },
  plugins: [
    new FriendlyErrorsWebpackPlugin(),
    new BundleAnalyzerPlugin({
      analyzerMode: 'disabled',
      generateStatsFile: env === PROD,
      statsFilename: path.resolve(__dirname, 'stats.json'),
    }),
    ...cleanDistPlugins,
    new CopyWebpackPlugin([
      {
        from: settings.theme.src.assets,
        to: settings.theme.dist.assets,
        flatten: true,
      },
      {
        from: settings.theme.src.layout,
        to: settings.theme.dist.layout,
      },
      {
        from: settings.theme.src.locales,
        to: settings.theme.dist.locales,
      },
      {
        from: settings.theme.src.snippets,
        to: settings.theme.dist.snippets,
      },
      {
        from: settings.theme.src.sections,
        to: settings.theme.dist.sections,
      },
      {
        from: settings.theme.src.templates,
        to: settings.theme.dist.templates,
      },
      {
        from: settings.theme.src.config,
        to: settings.theme.dist.config
      }
    ]),
    new MiniCssExtractPlugin({ // Combines all css into chunked files
      filename: '[name].css',
      chunkFilename: '[name].chunk.[chunkhash:5].css',
    }),
    new HtmlWebpackPlugin({
      excludeChunks: ['static'],
      filename: `${settings.theme.dist.snippets}/script-tags.liquid`,
      template: './lib/script-tags.html',
      inject: false,
      minify: env === PROD ? {
        ignoreCustomFragments: [
          /<%[\s\S]*?%>/,
          /<\?[\s\S]*?\?>/,
          /{{[\s\S]*?}}/, // Add liquid tags {{ ... }}
          /{%-[\s\S]*?-%}/, // Add liquid tags {%- ... -%}
        ],
        minifyJS: true,
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        useShortDoctype: false,
      } : false,
      isDevServer: false,
      liquidTemplates: getTemplateEntrypoints(settings),
      liquidLayouts: getLayoutEntrypoints(settings),
      entrypointsToLayoutTemplateFiles,
      templatesToLiquidCheck,
    }),
    new HtmlWebpackPlugin({
      excludeChunks: ['static'],
      filename: `${settings.theme.dist.snippets}/style-tags.liquid`,
      template: './lib/style-tags.html',
      inject: false,
      minify: env === PROD ? {
        ignoreCustomFragments: [
          /<%[\s\S]*?%>/,
          /<\?[\s\S]*?\?>/,
          /{{[\s\S]*?}}/, // Add liquid tags {{ ... }}
          /{%-[\s\S]*?-%}/, // Add liquid tags {%- ... -%}
        ],
        minifyJS: true,
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        useShortDoctype: false,
      } : false,
      isDevServer: false,
      liquidTemplates: getTemplateEntrypoints(settings),
      liquidLayouts: getLayoutEntrypoints(settings),
      injectCriticalCss(htmlWebpackPluginStats, compilation) {
        return _(htmlWebpackPluginStats.files.chunks)
          .map(chunk => chunk.css)
          .flatten()
          .filter(cssFilename => /^critical\b/.test(cssFilename))
          .map(cssFilename => `<style>${
              compilation.assets[cssFilename].source()
          }</style>`)
          .join('\n');
      },
      entrypointsToLayoutTemplateFiles,
      templatesToLiquidCheck,
    }),
  ],
  module: {
    rules: [
      {
        test: /\.(sa|sc|c)ss$/i, // Find all stylesheet imports and converts them to css files
        use: [
          {
            loader: env === DEV ? 'style-loader' : MiniCssExtractPlugin.loader,
            options: {
              esModule: false,
            },
          },
          {
            loader: 'css-loader',
            options: {
              importLoaders: 2,
              url: false,
              sourceMap: env === DEV,
            },
          },
          'postcss-loader',
          {
            loader: 'sass-loader',
            options: {
              sourceMap: env === DEV,
            },
          },
        ],
      },
      {
        test: /\.js$/,
        loader: env === DEV ? 'babel-loader' : ['babel-loader', 'eslint-loader'],
      }
    ],
  },
  resolve: {
    alias: {
      vue$: 'vue/dist/vue.esm.js',
    },
  },
};
