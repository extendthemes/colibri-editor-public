const colibri = require('../build/colibri.js')
const merge = require('webpack-merge')

module.exports = merge({
  NODE_ENV: '"production"'
}, colibri.env);