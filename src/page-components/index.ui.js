import Vue from 'vue';
import { ColibriRegisteredComponents } from './panels-definitions';
import SelectControl from '../components/controls/Select';
import _ from '@/common/utils/lodash';

import './components';
for (let name of Object.keys(ColibriRegisteredComponents)) {
  Vue.component(name, ColibriRegisteredComponents[name]);
}

let uiElements = {
  SelectControl,
};

for (let name of Object.keys(uiElements)) {
  Vue.component(name, uiElements[name]);
}

Object.defineProperty(Vue, '$registeredPanels', {
  get() {
    return ColibriRegisteredComponents;
  },
});
Object.defineProperty(Vue, '$colibriResolvedComponents', {
  get() {
    return _.get(Vue, '$iframe.Vue.$colibriResolvedComponents', {});
  },
});
