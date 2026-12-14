import _ from '@/common/utils/lodash';
import Vue from 'vue';

const getComponentData = (name, path, defaultValue = false) => {
  let component = _.get(Vue.$colibriComponentsData, name, defaultValue);
  if (path) {
    return _.get(component, path, defaultValue);
  }
  return component;
};

export { getComponentData };
