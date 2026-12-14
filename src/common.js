
if (top._extendBuilderWPData && top._extendBuilderWPData['assets_url']) {
  __webpack_public_path__ = top._extendBuilderWPData['assets_url'];
}
import { registerVueProperty } from '@/common/utils';
import Vue from 'vue';
import './vue-globals';
import AsyncComputed from 'vue-async-computed';
import vueBemCn from 'vue-bem-cn';
import VirtualCollection from 'vue-virtual-collection';
import VueShortKey from 'vue-shortkey';
import deepSet from '@/common/service/deep-set';
import VueVisible from 'vue-visible';
import DataModifiers from '@/common/mixins/data-modifiers';
import store from './store';

Vue.use(deepSet);
Vue.use(AsyncComputed);
Vue.use(VirtualCollection);
Vue.use(VueVisible);
Vue.use(vueBemCn, {
  methodName: 'b',
  delimiters: {
    ns: 'h-',
    el: '__',
    mod: '_',
    modVal: '-',
  },
});
Vue.use(VueShortKey, { prevent: ['input', 'textarea', '.ql-editor'] });

import VueHotkey from 'v-hotkey';
Vue.use(VueHotkey);

import * as svgicon from 'vue-svgicon';
import _ from '@/common/utils/lodash';
Vue.use(svgicon, {
  tagName: 'svgicon',
  defaultWidth: '16px',
  defaultHeight: '16px',
});
registerVueProperty('nextRulesChange', {
  get() {
    return callback => {
      this.$nextTick(() => {
        this.$nextTick(() => {
          this.$nextTick(() => {
            _.bind(callback, this)();
          });
        });
      });
    };
  },
});
const storeHelperInstance = new Vue({
  mixins: [DataModifiers],
  store,
});
registerVueProperty('storeData', {
  get() {
    return storeHelperInstance;
  },
});
