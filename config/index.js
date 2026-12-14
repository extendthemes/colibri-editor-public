'use strict';

const path = require('path');
const colibri = require('../build/colibri.js')

let assetsSubDirectorySources = [path.resolve(__dirname, "../static-free")];
if (colibri.env.pro) {
  assetsSubDirectorySources.push(path.resolve(__dirname, "../static"));
}
console.log('colibri.env.pro =>', colibri.env.pro);
console.log('assetsSubDirectorySources= >', assetsSubDirectorySources);
module.exports = {
  dev: {
    assetsSubDirectorySources : assetsSubDirectorySources,
    assetsSubDirectory: 'static',
    assetsPublicPath: '/',
    proxyTable: {},

    port: 8080,
    autoOpenBrowser: false,
    errorOverlay: true,
    notifyOnErrors: true,
    poll: false,

    useEslint: false,
    showEslintErrorsInOverlay: false,


    devtool: 'eval-source-map',

    cacheBusting: true,

    cssSourceMap: true
  },

  build: {
    index: path.resolve(__dirname, '../dist/index.html'),

    assetsRoot: path.resolve(__dirname, '../dist'),
    assetsSubDirectory: 'static',
    assetsSubDirectorySources : assetsSubDirectorySources,
    assetsPublicPath: '/',


    productionSourceMap: false,
    devtool: '#source-map',

    productionGzip: false,
    productionGzipExtensions: ['js', 'css'],

    bundleAnalyzerReport: process.env.npm_config_report
  }
};
