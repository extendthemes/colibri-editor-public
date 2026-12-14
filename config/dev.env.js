const merge = require('webpack-merge')
const prodEnv = require('./prod.env')
const colibri = require('../build/colibri.js')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"'
}, colibri.env)
