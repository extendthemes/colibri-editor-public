import _ from '@/common/utils/lodash';
import Vue from 'vue';

Vue.deepSet = (obj, path, value) => {
  let fields = _.isArray(path) ? path : _.toPath(path);
  let prop = fields.shift();

  if (!fields.length) {
    return Vue.set(obj, prop, value);
  }

  if (!_.has(obj, prop) || obj[prop] === null) {
    const objVal = fields.length >= 1 && _.isNumber(fields[0]) ? [] : {};
    Vue.set(obj, prop, objVal);
  }

  Vue.deepSet(obj[prop], fields, value);
};

export default VueInstance => {
  VueInstance.prototype.$deepSet = Vue.deepSet;
};
