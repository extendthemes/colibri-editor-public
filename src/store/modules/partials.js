import _ from '@/common/utils/lodash';
import Vue from 'vue';

const state = {
  partials: [],
  defaults: {},
  pagesPerPartial: {},
};

const actions = {
  INIT_PARTIALS({ commit }, { defaults }) {
    Vue.$service.api.call(
      'partials/index',
      { type: ['header', 'footer', 'partial'] },
      result => {
        let partials = typeof result === 'string' ? JSON.parse(result) : result;
        commit('LOAD_PARTIALS', partials);
      },
    );

    commit('LOAD_DEFAULTS', defaults);
  },

  LOAD_PARTIALS({ commit }, partials) {
    commit('LOAD_PARTIALS', partials);
  },

  UPDATE_DEFAULT({ commit, dispatch }, data) {
    commit('UPDATE_DEFAULT', data);
    dispatch('site/ADD_DUMMY_CHANGE', null, { root: true });
  },

  INIT_PAGES_PER_PARTIAL({ commit }, data) {
    commit('INIT_PAGES_PER_PARTIAL', data);
  },
  SET_PARTIAL_TO_PAGE({ commit }, data) {
    commit('SET_PARTIAL_TO_PAGE', data);
  },
};

const mutations = {

  LOAD_DEFAULTS(state, defaults) {
    state.defaults = defaults;
  },

  LOAD_PARTIALS(state, partials) {
    state.partials = partials;
  },

  UPDATE_DEFAULT(state, { type, key, id }) {
    _.set(state.defaults, [type, key], id);
  },
  INIT_PAGES_PER_PARTIAL(state, pagesPerPartial) {
    state.pagesPerPartial = pagesPerPartial;
  },
  SET_PARTIAL_TO_PAGE(state, { type, pageId, partialId }) {
    let partials = _.get(state.pagesPerPartial, type, {});
    _.each(partials, (pages, partialId) => {
      if (Array.isArray(pages) && pages.includes(pageId)) {
        partials[partialId] = pages.filter(
          partialPageId => partialPageId !== pageId,
        );
      }
    });
    let pages = _.get(partials, partialId, []);
    pages.push(pageId);
    _.set(partials, pageId, pages);
  },
};

const getters = {
  byType: state => {
    return _.groupBy(state.partials, 'type');
  },

  byId: state => {
    return _.keyBy(state.partials, 'id');
  },

  defaults: state => {
    return state.defaults;
  },
  pagesPerPartial: state => {
    return state.pagesPerPartial;
  },
  export: state => {
    return state.defaults;
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters,
};
