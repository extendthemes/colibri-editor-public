import { ColibriRenderer } from '@/apps/renderer/colibri-renderer';
import '@/common.js';
import Vue from 'vue';
import store from '@/store';
import { registerVueProperty, removeEmpty } from '@/common/utils';
import _ from '@/common/utils/lodash';

Vue.directive('sortable', {});
Vue.directive('observer', {});

registerVueProperty('mainStore', {
  get() {
    return store;
  },
});

registerVueProperty('eventBus', {
  get() {
    return store._vm;
  },
});

registerVueProperty('flags', {
  get() {
    return process.env;
  },
});

const renderer = new ColibriRenderer({
  store,
});

const colibri = {
  renderer,
};

export { colibri };

window.colibriVirtual = colibri;
