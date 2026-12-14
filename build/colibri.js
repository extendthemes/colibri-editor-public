var argv = require('minimist')(process.argv.slice(2));
var _ = require("lodash")
let env = _.omitBy({
  live : argv['live'],
  pro: !argv['free'],
  internal: !!argv['internal'],
  all:true,
  dev: process.env.NODE_ENV !== 'production'
}, _.isNil)

module.exports = {
  env : env
};