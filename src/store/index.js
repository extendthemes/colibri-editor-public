import Vue from 'vue';
import Vuex from '@/common/libraries/vuex/vuex.esm';

import sheet from './modules/sheet';
import site from './modules/site';
import page from './modules/page';
import content from './modules/content';
import ui from './modules/ui';
import admin from './modules/admin';

import partials from './modules/partials';

import { SET_CURRENT_PAGE } from './constants';

import { medias } from '@/common/node-structure/medias';
import _ from '@/common/utils/lodash';
import { convertThemeColorsArrayToObject } from '@/store/utils';
import { jsondiffpatch } from '@/common/utils/jsondiff';
import { shouldDisableUi } from '@/page-components/copyright/utils';

Vue.use(Vuex);

let store = new Vuex.Store({
  state: {
    currentPageId: -1,
    medias,
    allNodesByIdKey: 0,
    rulesByIdKey: 0,
    activePagePartialsKey: 0,
    mounted: {},
  },

  modules: {
    sheet,
    site,
    page,
    content,
    ui,
    admin,
    partials,
  },

  actions: {
    load: ({ state, commit, rootState }, data) => {
      commit('load', data);
    },

    PATCH_STORE: ({ state, commit }, data) => {
      commit('PATCH_STORE', data);
    },
    updateAllNodesByIdKey: ({ state, commit }) => {
      commit('updateAllNodesByIdKey');
    },

    updateActivePagePartialsKey: ({ state, commit }) => {
      commit('updateActivePagePartialsKey');
    },

    updateRulesByIdKey: ({ state, commit }) => {
      commit('updateRulesByIdKey');
    },
  },

  mutations: {
    [SET_CURRENT_PAGE](state, pageId) {
      state.currentPageId = pageId;
    },

    PATCH_STORE(state, data) {
      jsondiffpatch.patch(state, data);
    },

    updateActivePagePartialsKey(state) {
      state.activePagePartialsKey = state.activePagePartialsKey + 1;
    },

    updateAllNodesByIdKey(state) {
      state.allNodesByIdKey = state.allNodesByIdKey + 1;
    },

    updateRulesByIdKey(state) {
      state.rulesByIdKey = state.rulesByIdKey + 1;
    },

    load(state, data) {
      if (data) {
        let themeData = _.get(data, 'options.theme', {});
        let themeProps = Object.keys(themeData);

        themeData = _.cleanDeep(themeData);
        _.each(themeProps, name => {
          let value = _.get(themeData, name, null);
          if (value !== null) {
            _.mergeNoArrays(state.site.theme, { [name]: value });
          }
        });

        _.set(state, 'site.theme.fonts.native', {});

        let colors = _.get(themeData, 'colors', false);
        if (colors) {
          if (Array.isArray(colors)) {
            state.site.theme.colors = convertThemeColorsArrayToObject(colors);
          } else {
            state.site.theme.colors = colors;
          }
        }

        state.site.options = _.omit(data.options, 'theme');

        let pageData = _.get(data, 'page.data', false);
        if (pageData) {
          state.page.data = pageData;
        }

        Vue.set(state, 'site', _.cloneDeep(state.site));
        let pages = _.get(data, 'pages', []);
        this.dispatch('page/LOAD_PAGES', { pages });
      }
    },
  },

  getters: {
    currentPageId: state => {
      return state.currentPageId;
    },

    medias: state => {
      return state.medias;
    },

    mediasById: state => {
      return _.keyBy(state.medias, 'id');
    },
    mounted: state => {
      return state.mounted;
    },

    export: state => {
      return state.site.export;
    },
  },

  strict: false,
});

function getAreaDetails(areaNode) {
  let toPick = ['id', 'name', 'meta'];
  let node = _.omit(areaNode, 'json');
  node.json = _.pick(areaNode.json, toPick);
  node.json.children = [];
  _.each(areaNode.json.children, areaChild => {

    let disabledUi = shouldDisableUi(areaChild);
    node.json.children.push({
      ..._.pick(areaChild, toPick),
      disabledUi,
    });
  });
  return _.cloneDeep(node);
}

store.watch(
  function() {
    return store.getters['page/activePagePartialsModified'];
  },
  function() {
    let value = store.getters['page/activePagePartials'];
    store.dispatch('updateActivePagePartialsKey');
    let details = {};
    _.each(value, (partial, name) => {
      details[name] = getAreaDetails(partial);
    });
    store.state.__activePagePartials = details;
  },
  {
    immediate: true,
  },
);
store.watch(
  function() {
    return store.getters['page/nodesUpdatedTrigger'];
  },
  function() {
    _.delay(() => {
      let nodes = store.getters['page/allNodesById'];
      let selectedNodeId = store.getters['page/selectedNodeId'];
      if (selectedNodeId != -1 && !_.has(nodes, selectedNodeId)) {
        store.dispatch('page/SET_SELECTED_NODE', -1);
      }
    }, 500);
  },
  {
    immediate: true,
  },
);

let staticStore = {
  proBadgeSelectedElement: null,
  colibriImages: {},
};
export { staticStore };
export default store;
