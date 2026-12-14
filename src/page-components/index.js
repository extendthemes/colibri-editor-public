import RootElement from './base/HopRootElement.vue';
import Vue from 'vue';

import './base/directives';
import { ColibriRegisteredComponents } from './components-definitions';
import { resolvedComponents } from './base/register/resolved-components';

for (let name of Object.keys(ColibriRegisteredComponents)) {
  Vue.component(name, ColibriRegisteredComponents[name]);
}

let hopComponents = {
  RootElement,
};

for (let name of Object.keys(hopComponents)) {
  Vue.component('Hop' + name, hopComponents[name]);
}

Object.defineProperty(Vue, '$colibriComponentsData', {
  get() {
    return Vue.$app.colibriComponentsData;
  },
});

Object.defineProperty(Vue, '$colibriResolvedComponents', {
  get() {
    return resolvedComponents;
  },
});

export default {
  ...hopComponents,
};
