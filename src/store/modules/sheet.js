import { RESERVE_ID } from '@/store/constants';
import _ from '@/common/utils/lodash';
import Vue from 'vue';
import cleanDeep from 'clean-deep';
import { extractPartialFromRuleName } from '@/common/node-structure/utils/style';
import { applyRuleMigrations } from '@/common/node-structure/migration';
import { replaceColibriImages } from '@/common/utils/nodes';

const state = {
  rules: [],
  nextId: 0,
};

function cleanRules(rules) {
  _.each(rules, rule => {
    _.unset(rule, 'css');
  });
  return cleanDeep(rules, { emptyStrings: false });
}
const migrate = rules => {
  _.each(rules, rule => {
    return applyRuleMigrations(rule);
  });
};
const actions = {
  INIT({ commit }, { rules }) {
    commit('LOAD', cleanRules({ rules }));
    migrate(rules);
  },

  RELOAD({ commit }, { rules }) {
    commit('LOAD', { rules: _.cloneDeep(rules) });
  },

  LINK: ({ commit, getters, dispatch }, { nodeId, styleId }) => {
    commit('LINK', { nodeId, styleId });
  },

  ADD: ({ commit, getters, dispatch, options }, rules) => {
    commit('ADD', cleanRules(rules), _.omit(options, ['root']));
    migrate(state.rules);
    commit('REFRESH');
  },

  UPDATE_RULE: ({ commit, getters, dispatch }, options) => {
    commit('UPDATE_RULE', _.cloneDeep(options));
  },

  RESERVE_ID: ({ state, commit }) => {
    commit('RESERVE_ID');
    return state.nextId;
  },

  UPDATE_CSS: ({ state, commit, dispatch }, data) => {
    commit('UPDATE_CSS', data);
  },

  REFRESH({ commit }) {
    commit('REFRESH');
  },
  REMOVE_PARTIALS: ({ commit }, partials) => {
    commit('REMOVE_PARTIALS', partials);
  },

  REPLACE_COLIBRI_IMAGES: ({ commit }) => {
    commit('REPLACE_COLIBRI_IMAGES');
  },

  CLEAN({ commit }) {
    let styleRefs = this.getters['page/byStyleRef'];
    let refs = this.getters['sheet/byId'];

    let currentIds = this.getters['page/activePagePartialsIds'];
    let toBeRemoved = [];

    _.each(refs, ref => {
      if (!_.has(styleRefs, ref.id)) {
        let nodes = _.get(ref, 'nodes', []);

        if (!nodes.length) {
          toBeRemoved.push(ref);
        } else {
          let otherPagesNodes = _.filter(nodes, id => {
            let oldId = parseInt(id);
            if (!isNaN(oldId)) {
              return _.indexOf(currentIds, oldId) == -1;
            }
            return false;
          });

          if (!otherPagesNodes.length) {
            toBeRemoved.push(ref);
          } else {
          }
        }
      }
    });
    commit('CLEAN', { remove: toBeRemoved });
  },
};

const mutations = {
  RESERVE_ID(state) {
    state.nextId++;
  },

  LOAD(state, { rules }) {
    if (!rules) {
      rules = [];
    }
    state.rules = rules;
    state.nextId = this.getters['sheet/maxId'];
  },

  LINK(state, { nodeId, styleId }) {
    let rule = _.get(this.getters['sheet/byId'], styleId, {});

    let nodes = _.get(rule, 'nodes', []);
    nodes = _.union(nodes, [nodeId]);
    Vue.set(rule, 'nodes', _.uniq(nodes));
  },

  ADD(state, rules) {
    Vue.set(state, 'rules', state.rules.concat(rules));
  },

  REFRESH(state) {
    let styleRefs = this.getters['page/byStyleRef'];
    let refs = this.getters['sheet/byId'];

    let currentIds = this.getters['page/activePagePartialsIds'];


    _.each(styleRefs, (nodes, ref) => {
      let ids = _.map(nodes, 'id');
      let style = _.get(refs, ref);
      if (!_.isUndefined(style)) {
        let oldNodes = _.get(style, 'nodes', []);

        let otherPagesNodes = _.filter(oldNodes, id => {
          let oldId = parseInt(id);
          if (!isNaN(oldId)) {
            return _.indexOf(currentIds, oldId) == -1;
          }
          return false;
        });

        oldNodes = _.union(otherPagesNodes, ids);

        Vue.set(style, 'nodes', oldNodes);
      }
    });
  },

  REMOVE_PARTIALS(state, partials) {

    let partialsById = _.keyBy(partials, id => {
      return id;
    });

    let refs = this.getters['sheet/byId'];
    _.each(refs, (style, ref) => {
      let oldNodes = _.get(style, 'nodes', []);
      _.filter(oldNodes, nodeId => {
        let partialId = extractPartialFromRuleName(nodeId);
        if (_.has(partialsById, partialId)) {
          return false;
        }
        return true;
      });

      Vue.set(style, 'nodes', oldNodes);
    });
  },

  CLEAN(state, { remove }) {
    Vue.set(state, 'rules', _.difference(state.rules, remove));
  },

  UPDATE_RULE(state, { id, data, merge = false } = {}) {
    let rule = _.get(this.getters['sheet/byId'], id, false);
    if (rule) {
      if (merge) {
    _.merge(rule, data);
      } else {
        _.each(data, (value, key) => {
          Vue.deepSet(rule, key, value);
        });
      }
    }
  },

  UPDATE_CSS(state, { cssById }) {
    let rules = this.getters['sheet/byId'];
    _.each(cssById, (value, id) => {
      if (rules[id]) {
        Vue.set(rules[id], 'css', value);
      }
    });
  },
};

const getters = {
  maxId: (state, getters) => {
    let max = 0;
    if (getters.rules.length) {
      max = _.maxBy(getters.rules, 'id');
      max = max.id;
    }
    return max++;
  },
  nextId: state => {
    return state.nextId;
  },

  rules: state => {
    return [].concat(state.rules);
  },
  byType: (state, getters) => {
    return _.groupBy(getters['rules'], 'type');
  },
  byId: (state, getters) => {
    return _.keyBy(getters['rules'], 'id');
  },

  export: (state, getters) => {
    let rules = _.map(state['rules'], rule => {
      return _.omit(rule, ['css']);
    });

    return {
      rules,
    };
  },

  exportCss: (state, getters) => {
    let result = _.reduce(
      getters.rules,
      function(acc, rule) {
        let css = _.get(rule, 'css', false);
        if (css) {
          acc[rule.id] = css;
        }
        return acc;
      },
      {},
    );
    return result;
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters,
};
