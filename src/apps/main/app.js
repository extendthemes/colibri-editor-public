import Sortable from '@/common/libraries/sortablejs';
import _ from '@/common/utils/lodash';
import WpService from '@/common/service/wp';
import { prepareInitData } from '@/common/utils/init';
import { ColibriAppBase } from '@/apps/iframe/app-base';
import Vue from 'vue';
import store from '@/store';

import VuexHistory from '@/common/libraries/vuex-history';
import { subscribeToStore } from '@/store/store-mutation-triggers';
import { colibriWorker, UtilityWorker } from '@/worker';
import { decompress } from '@/common/utils/compress';
import { prepareContentImport } from '@/common/node-structure/import';
import { getAllUsedStyleRefs } from '@/common/utils/nodes';

Vue.use(VuexHistory);
Vue.use(WpService);

let options = {};

const startFromPage = () => {
  let url = new URL(top.location + '');
  let page = url.searchParams.get('colibri-start-from-page');
  return page;
};

class ColibriApp extends ColibriAppBase {
  constructor(options) {
    super(options);

    let { sidebar, sections } = options;
    this.iframeHop = {};
    this.sidebar = sidebar;
    this.sections = sections;

    this.vuexHistory = new VuexHistory(store, [], 999999);
  }
  usedRulesById(partials) {
    return getAllUsedStyleRefs(partials);
  }

  async exportToOption(exportOptions, { pageID = -1, value = {} } = {}) {
    let newValue = await this.export(exportOptions);
    let newOptionValue = await new UtilityWorker().call(
      'utils.exportToOption',
      {
        pageID,
        value,
        newValue,
      },
    );
    return newOptionValue;
  }

  load(data) {
    super.load(data);

    const pagesPerPartial = this.$wp.data('pagesPerPartial', {});
    store.dispatch('partials/INIT_PAGES_PER_PARTIAL', pagesPerPartial);

    this.sidebar.afterLoadCallback();

    Vue.$service.resource({ path: 'webFonts' }).then(webFonts => {
      Vue.$service.setValue('webFonts', webFonts);
    });

    Vue.$service.resource({ path: 'svgIcons' }).then(icons => {
      Vue.$service.setValue('svgIconsList', decompress(icons));
      store.dispatch('site/UPDATE_SVG_LIST');
    });

    _.delay(() => {
      this.subscribeToStore();
    }, 100);
  }

  async subscribeToStore() {
    const _saveSnapshot = _.debounce(() => {
      this.vuexHistory.saveSnapshot();
    }, 1000);

    subscribeToStore((mutation, state) => {
      _saveSnapshot();
    });

    this.vuexHistory.clearHistory();

    const _triggerChange = _.debounce(() => {
      this.sidebar.$emit('change');
    }, 2000);

    subscribeToStore((mutation, state) => {
      _triggerChange();
    });

    store._vm.$on('after_history_action', () => {
      _triggerChange();
    });
  }

  get colibriComponentsData() {
    return Vue.$colibriComponentsData;
  }

  get iframe() {
    return this.iframeHop;
  }

  get Sortable() {
    return Sortable;
  }

  get styleManager() {
    return Vue.$styleManager;
  }

  loadPageSections(sections = []) {
    let contentNode = {
      name: `hop-content`,
    };
    let allRules = [];
    let allSections = [];

    _.each(sections, section => {
      console.error('section##', section);

      let value = JSON.parse(section.value);
      let { node, rules } = prepareContentImport(value);

      allSections = allSections.concat([node]);
      allRules = allRules.concat(rules);
    });

    contentNode.children = allSections;

    store.dispatch('page/UPDATE_PARTIAL', {
      data: {
        json: contentNode,
        context: { rules: allRules },
      },
      type: 'content',
    });
  }

  maybeLoadPageTemplate() {
    let pageToLoad = startFromPage();
    if (pageToLoad) {
      let pages = store.getters['content/templateSpecificPages'];
      let sections = pages[pageToLoad]['sections'];
      console.warn('sections', sections);
      this.loadPageSections(sections);
    }
  }

  loadTemplateData(templateId) {
    if (!templateId) {
      return;
    }
    let value = Vue.$wp.data('baseTemplateData');
    if (value) {
      store.dispatch('content/LOAD_BASE_TEMPLATE_DATA', value);
    }
  }

  init(_options) {
    options = _.defaultsDeep(options, _options);
    let data = prepareInitData(options);
    this.sidebar.$mount(options.sidebar.selector);
    this.sections.$mount(options.sections.selector);
    this.load(data);
  }

  async html(parts, clone = true) {
    let result = await this.iframe.render(clone ? _.cloneDeep(parts) : parts);
    return result;
  }

  generatePartialMeta(partial) {
    return this.iframe.generatePartialMeta(partial);
  }
}

export { ColibriApp };
