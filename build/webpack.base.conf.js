const path = require('path');
const utils = require('./utils');
const colibri = require('./colibri');
const config = require('../config');
const vueLoaderConfig = require('./vue-loader.conf');
const { VueLoaderPlugin } = require('vue-loader');
var allEntries = require('./entries');
var entries = require('./entries');
const webpack = require('webpack');
const ModifyIdPlugin = require('./modify-id-weback-plugin');

process.argv.forEach(function(val, index, array) {
  if (val.indexOf('--entries=') != -1) {
    entries = {};
    let enabledEntries = val.split('=')[1].split(',');
    enabledEntries.forEach(entry => {
      entries[entry] = allEntries[entry];
    });
  }
});

function resolve(dir) {
  return path.join(__dirname, '..', dir);
}

const createLintingRule = () => ({
  test: /\.(js|vue)$/,
  loader: 'eslint-loader',
  enforce: 'pre',
  include: [resolve('src'), resolve('test')],
  options: {
    formatter: require('eslint-friendly-formatter'),
    emitError: true,
    emitWarning: !config.dev.showEslintErrorsInOverlay,
  },
});

const preprocesor = {
  loader: 'condition-loader',
  options: colibri.env,
};

console.log('preprocesor', preprocesor);
const lodashPlugin = new webpack.ProvidePlugin({
  _: [path.resolve(__dirname, '../src/common/utils/lodash.js'), '_'],
});
module.exports = {
  context: path.resolve(__dirname, '../'),
  entry: entries,
  output: {
    path: config.build.assetsRoot,
    filename: '[name].js',
    globalObject: 'this',
    publicPath:
      process.env.NODE_ENV === 'production'
        ? config.build.assetsPublicPath
        : config.dev.assetsPublicPath,
  },
  plugins: [
    new VueLoaderPlugin(),
    lodashPlugin,
    new ModifyIdPlugin({ prefix: 'ColibriWebpack_' }),
  ],
  resolve: {
    extensions: ['.js', '.ts', '.tsx', '.vue', '.json'],
    alias: {
      vue$: resolve('src/common/libraries/vue/dist/vue.esm.js'),
      '@': resolve('src'),
      '@root': resolve(''),
    },
    modules: [path.resolve(__dirname, 'local_modules'), 'node_modules'],
  },
  module: {
    rules: [
      ...(config.dev.useEslint ? [createLintingRule()] : []),
      {
        test: /\.tsx?$/,
        loader: 'ts-loader',
        options: { appendTsSuffixTo: [/\.vue$/] },
      },

      {
        parser: {
          amd: false,
        },
      },

      {
        test: /\.worker\.js$/,
        use: { loader: 'worker-loader', options: { inline: true } },
      },

      {
        test: /\.vue$/,
        use: [
          {
            loader: 'vue-loader',
            options: vueLoaderConfig,
          },
          preprocesor,
        ],
      },
      {
        test: /\.js$/,
        use: ['babel-loader', preprocesor],
        include: [
          resolve('src'),
          resolve('test'),
          resolve('node_modules/webpack-dev-server/client'),
          resolve('node_modules/deepdash-es'),
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('img/[name].[hash:7].[ext]'),
        },
      },
      {
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('media/[name].[hash:7].[ext]'),
        },
      },
      {
        test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/,
        loader: 'url-loader',
        options: {
          limit: 10000,
          name: utils.assetsPath('fonts/[name].[hash:7].[ext]'),
        },
      },
    ],
  },
  node: {
    setImmediate: false,
    dgram: 'empty',
    fs: 'empty',
    net: 'empty',
    tls: 'empty',
    child_process: 'empty',
  },
};
