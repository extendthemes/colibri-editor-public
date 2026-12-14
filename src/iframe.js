'use strict';
import { registerVueProperty } from '@/common/utils';
if (top && top.hop && top.hop.clean) {
  top.hop.clean();
}

import './common.js';
import './theme.js';

import _ from '@/common/utils/lodash';
import Vue from 'vue';

import '@/common/libraries/iframe';
import '@/page-components/index';
import '@/page-components/preview-handlers';
import store from './store';
import ContentRenderer from './components/page-frame/renderers/ContentRenderer';
import PreviewUi from './components/page-frame/PreviewUi';
import PartialRenderer from '@/components/page-frame/renderers/PartialRenderer';

import VueScrollTo from 'vue-scrollto';
import StartWPCustomizerHooks from '@/components/page-frame/wp-customize-preview-hooks';

import Sortable from '@/common/libraries/sortablejs';

import observer from 'vue-mutation-observer';
import { i18n } from '@/common/strings/i18n';
Vue.use(observer);

Vue.directive('sortable', {
  inserted(el, binding) {
    if (top.hop.Sortable && binding.value) {
      el.sortableInstance = Sortable.create(el, binding.value || {});
      el.topSortableInstance = top.hop.Sortable.create(el, binding.value || {});
    }
  },
  unbind(el) {
    el.sortableInstance.destroy();
    el.sortableInstance = null;

    el.topSortableInstance.destroy();
    el.topSortableInstance = null;
  },
});

const getMainAppValue = (path, defaultValue) => {
  let hop = _.get(window.top, 'hop', {});
  if (!path) {
    return hop;
  }
  return _.get(hop, path, defaultValue);
};

var mainApp = getMainAppValue('', {});
var parentStore = () => {
  return getMainAppValue('sidebar.$store', {});
};

mainApp.parentSubscribe = parentStore().subscribe(function(
  mutation,
  parentState,
  options,
) {
  if (options && options.source == 'iframe') {
    return;
  }
  if (mutation.type.match(/content\//)) {
    return;
  }
  store.commit(mutation.type, _.cloneDeep(mutation.payload), {
    ...options,
    source: 'parent',
  });
});

var storeUnsubscribe = store.subscribe(function(
  mutation,
  parentState,
  options,
) {
  if (options && options.source == 'parent') {
    return;
  }
  parentStore().commit(mutation.type, _.cloneDeep(mutation.payload), {
    ...options,
    source: 'iframe',
  });
});
let initialState = _.cloneDeep(store.state);
let modules = parentStore().state;
for (let moduleName in modules) {
  for (let prop in modules[moduleName]) {
    if (moduleName == 'content') {
      continue;
    }
    Vue.set(
      store.state[moduleName],
      prop,
      _.cloneDeep(modules[moduleName][prop]),
    );
  }
}
modules = null;

store.dispatch('page/invalidateNodesList');

registerVueProperty('iframe', {
  get: () => {
    return window.hop;
  },
});

registerVueProperty('app', {
  get() {
    return top.hop;
  },
});

registerVueProperty('parentColibri', {
  get() {
    return parentStore();
  },
});

registerVueProperty('mainStore', {
  get() {
    return parentStore();
  },
});
registerVueProperty('eventBus', {
  get() {
    return parentStore()._vm;
  },
});

registerVueProperty('flags', {
  get() {
    return process.env;
  },
});

registerVueProperty('service', {
  get() {
    return getMainAppValue('sidebar.$service');
  },
});

registerVueProperty('history', {
  get() {
    return getMainAppValue('sidebar.$history');
  },
});

import HtmlRenderer from '@/components/page-frame/renderers/HtmlRenderer';
let saveRenderer = new Vue({
  i18n,
  store,
  components: { HtmlRenderer },
  methods: {
    async html(parts) {
      let html = saveRenderer.$children[0].render(parts);
      return html;
    },
  },
  template: '<html-renderer/>',
});

import HStyleManager from '@/page-components/base/style-manager';
import { mediasById } from '@/common/node-structure/medias';
Vue.use(HStyleManager, { medias: mediasById });
let previewUi = new Vue({
  i18n,
  store,
  components: { PreviewUi },
  mixins: [globalStyleMixin],
  created() {},
  template: '<PreviewUi/>',
});

function getPartialRenderer(type) {
  if (type == 'content') {
    return new Vue({
      i18n,
      store,
      components: { ContentRenderer },
      created() {},
      template: '<ContentRenderer/>',
    });
  } else {
    return new Vue({
      i18n,
      store,
      components: { PartialRenderer },
      created() {},
      template: `<PartialRenderer type="${type}"/>`,
    });
  }
}

StartWPCustomizerHooks();

import { generatePartialMeta } from '@/page-components/base/export/export-store';
import { globalStyleMixin } from '@/page-components/body/style';
import { getPreviewWindow } from '@/common/utils/dom';
import { ELEMENTS } from '@/page-components/components-list';

var lastScrollCancel;
var mounted = {};

window.hop = {
  store,
  window,
  previewUi,
  Vue,
  generatePartialMeta,
  async render(partials) {
    return saveRenderer.html(partials);
  },
  scrollTo: _.debounce(function(id) {
    let allNodes = Vue.$mainStore.getters['page/allNodesById'];
    const getElementSection = model => {
      if (!model || model.name === ELEMENTS.SECTION) {
        return model;
      }
      return getElementSection(_.get(allNodes, model.parentId));
    };
    const sectionInFooterParallax = id => {
      let model = _.get(allNodes, id);
      if (!model.type === 'footer') {
        return false;
      }
      let sectionModel = getElementSection(model);
      let footerModel = _.get(allNodes, _.get(sectionModel, 'parentId'));
      if (!footerModel) {
        return false;
      }
      let useFooterParallax = Vue.$app.sidebar.getProp(
        'useFooterParallax',
        false,
        { nodeId: footerModel.id },
      );
      return useFooterParallax;
    };
    if (lastScrollCancel) {
      lastScrollCancel();
    }
    let sectionEl = document.querySelector(`[v-previewId="${id}"]`);

    if (sectionEl) {
      if (sectionInFooterParallax(id)) {
        let container = document.querySelector('#page-top');
        container.scrollIntoView({ block: 'end', behavior: 'smooth' });
      } else {
        lastScrollCancel = VueScrollTo.scrollTo(sectionEl, 500, {
          easing: 'linear',
          offset() {
            let element = sectionEl;
            let window = getPreviewWindow();
            if (!window || !element) {
              return 0;
            }
            let windowHeight = window.innerHeight;
            let elementHeight = element.offsetHeight;
            let difference = windowHeight - elementHeight;
            if (isNaN(difference) || difference <= 0) {
              return 0;
            }
            return -(difference / 2);
          },
        });
      }
    }
  }, 500),

  mount(partials) {
    function areaSelector(name) {
      return '#extend-builder-' + name + '-json';
    }

    let mountPoints = {};
    Object.keys(partials).forEach(function(name) {
      let el = jQuery(areaSelector(name));
      if (el.length) {
        mountPoints[name] = el.parent()[0];
      }
    });

    saveRenderer.$mount();
    previewUi.$mount(document.getElementById('extend-builder-preview-ui-json'));

    mounted = { ...mounted, saveRenderer, previewUi };

    _.each(mountPoints, (mount, name) => {
      if (!_.has(this, name)) {
        var partialRenderer = getPartialRenderer(name);
        this[name] = partialRenderer;
      }
      if (this[name]) {
        this[name].$mount(mount);
      }
      mounted[name] = this[name];
    });

    Vue.nextTick(function() {
      window.wp.customize.trigger('colibri-editor-preview-ready');
    });

    Vue.set(
      parentStore().state,
      'mounted',
      _.mapValues(mounted, () => {
        return true;
      }),
    );
  },

  unmount() {
    _.each(mounted, (mountPoint, name) => {
      mountPoint.$destroy();
    });
  },
};

top.hop.iframeHop = window.hop;

function onbeforeunload() {

  if (mainApp && mainApp.parentSubscribe) {
    mainApp.parentSubscribe();
    mainApp.parentSubscribe = null;
  }

  storeUnsubscribe();
  store.replaceState(initialState);
  if (lastScrollCancel) {
    lastScrollCancel();
  }

  if (window.hop) {
    window.hop.unmount();
  }
  top.hop.clean = null;
  store._vm.$destroy();
  mainApp = null;
  _.unset(top, 'hop.iframeHop');
}

top.hop.clean = onbeforeunload;

window.onbeforeunload = function() {
  onbeforeunload();
};
