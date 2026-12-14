import Vue from 'vue';
import { mapIds, markParents, prepareElements } from '../utils';
import _ from '@/common/utils/lodash';

import {
  ADD_NODE,
  DELETE_NODE,
  MOVE_NODE,
  REORDER_NODE,
  RESERVE_ID,
  SET_HOVERED_NODE,
  SET_SELECTED_NODE,
  SET_SELECTED_NODE_DOM_UUID,
  BACK_TO_GENERAL_SETTINGS_PANEL,
  SET_SELECTED_NODE_ADVANCED,
  SORT_CHILD_NODES,
  UPDATE_NODE,
} from '../constants';

import { nextUuid } from '@/common/utils/uuid';
import store from '@/store/index';
import { structure } from '@/common/node-structure/structure';
import { ELEMENTS } from '@/page-components/components-list';
import { getMainSection, getParentOfType } from '@/page-components/utils';
import { shouldDisableUi } from '@/page-components/copyright/utils';

const state = {
  activePageId: -1,
  pages: {},

  data: {
    defaultTypes: {
      post: -1,
    },
  },

  activeOverlays: [],

  selectedNodeId: -1,
  selectedNodeDomUuid: -1,
  hoveredNodeId: -1,
  hoveredSectionId: -1,
  hoveredColumnId: -1,

  nodesUpdatedTrigger: 0,
  linkedNodes: {},

  ids: {
    header: 0,
    content: 0,
    footer: 0,
    sidebar: 0,
    main: 0,
  },
  modifiedById: {},
  metasById: {},
  nodesById: {},
  partialsToAssign: {},
};

const actions = {
  LINK_NODES: ({ commit }, nodes) => {
    commit('LINK_NODES', nodes);
  },

  MARK_PARENTS: ({ commit }, nodes) => {
    commit('MARK_PARENTS', nodes);
  },

  invalidateNodesList: ({ commit, getters }) => {
    commit('invalidateNodesList');
  },

  MARK_NODES: ({ commit }, nodes) => {
    commit('MARK_NODES', nodes);
  },

  LOAD_PAGES: ({ commit, dispatch, getters }, data) => {
    commit('LOAD_PAGES', data);
    commit('invalidateNodesList');
  },

  ASSIGN_PARTIAL: ({ commit }, { data }) => {
    commit('ASSIGN_PARTIAL', data);
  },

  UPDATE_PARTIAL: ({ commit, getters }, { data, type }) => {

    let { json, meta, id, context = {} } = data;

    let partialId = id;
    if (_.isUndefined(partialId)) {
      partialId = getters['activePagePartials'][type]['id'];
    }

    let update = {};

    let { node, rules } = prepareElements(JSON.parse(JSON.stringify(json)), {
      partialId,
      nextId: () => {
        return nextUuid(type, partialId);
      },
    });

    if (context && context.rules && !_.isEmpty(context.rules)) {
      rules = rules.concat(context.rules);
    }

    if (rules.length) {
      store.dispatch('sheet/ADD', rules);
    }

    node.type = type;

    update.json = node;

    if (meta) {
      update.meta = meta;
    }

    if (!_.isUndefined(id)) {
      update.id = id;
    }

    commit('UPDATE_PARTIAL', {
      type,
      pageId: state.activePageId,
      data: update,
    });
    commit('invalidateNodesList');
  },

  RESERVE_ID: ({ commit }, data) => {
    commit(RESERVE_ID, data);
  },

  [SET_SELECTED_NODE]: ({ commit, dispatch, rootGetters }, nodeId, domUuid) => {
    const menuItems = rootGetters['ui/sidebarMenuItems'];
    const defaultMenu = {
      name: menuItems.optionsMenu,
      options: null,
    };
    dispatch('ui/openSidebarMenuItem', defaultMenu, { root: true });
    commit(SET_SELECTED_NODE, nodeId, domUuid);
  },

  [BACK_TO_GENERAL_SETTINGS_PANEL]: ({ dispatch, rootGetters }) => {
    const activeSidebarMenu = rootGetters['ui/activeSidebarMenu'];
    dispatch('page/SET_SELECTED_NODE', -1, { root: true });
    dispatch(
      'ui/openSidebarMenuItem',
      { name: activeSidebarMenu },
      { root: true },
    );
  },

  [SET_SELECTED_NODE_ADVANCED]: (
    { commit, dispatch, rootGetters },
    { nodeId, menuOptions },
  ) => {
    const menuItems = rootGetters['ui/sidebarMenuItems'];
    const defaultMenu = {
      name: menuItems.optionsMenu,
      options: null,
    };

    const menuOptionsWithDefault = menuOptions || {};

    const mergedMenuOptions = _.merge({}, defaultMenu, menuOptionsWithDefault);

    dispatch('ui/openSidebarMenuItem', mergedMenuOptions, { root: true });
    commit(SET_SELECTED_NODE, nodeId);
  },

  SET_HOVERED_NODE: ({ commit }, nodeId) => {
    commit(SET_HOVERED_NODE, nodeId);
  },

  ADD_NODE: ({ commit, getters, dispatch, options }, data) => {
    return new Promise((resolve, reject) => {
      let parentId = data.parentId;
      let type = data.type;
      let element = data.element || data;
      let context = data.context || {};

      let byId = getters['allNodesById'];

      let slot = _.get(data, 'slot', false);

      if (!_.isUndefined(parentId)) {
        let parentNode = byId[parentId];
        type = parentNode.type;
      } else {
        if (!type) {
          type = 'content';
          parentId = getters[type + 'RootId'];
        }
      }

      let elements = [element];
      if (_.isArray(element)) {
        elements = element;
      }

      let inserted = [];
      let newRules = [];

      if (context.rules) {
        newRules = newRules.concat(context.rules);
      }

      _.each(elements, el => {
        let partialId = _.get(getters['activePagePartials'], [type, 'id'], 0);
        let { node, rules } = prepareElements(JSON.parse(JSON.stringify(el)), {
          partialId,
          nextId: () => {
            return nextUuid(type, partialId);
          },
        });

        if (rules.length) {
          newRules = newRules.concat(rules);
        }

        node.type = type;
        node.parentId = parentId;

        inserted.push(node);
      });

      if (newRules.length) {
        dispatch('sheet/ADD', newRules, { ...options, root: true });
      }

      commit(
        ADD_NODE,
        {
          element: JSON.stringify(inserted),
          after: data.after,
          before: data.before,
          index: data.index,
          slot,
        },
        options,
      );

      commit('invalidateNodesList');
      commit('sheet/REFRESH', undefined, { root: true });

      Vue.nextTick(() => {
        byId = getters['allNodesById'];

        let insertedNodes = [];
        _.each(inserted, item => {
          insertedNodes.push(byId[item.id]);
        });

        resolve(insertedNodes);
      });
    });
  },

  CHANGE_STYLE: ({ commit, dispatch }, data) => {
    commit('CHANGE_STYLE', data);
    commit('sheet/REFRESH', undefined, { root: true });
  },

  UNLINK_STYLE: ({ commit, rootGetters, dispatch }, data) => {
    let byId = rootGetters['page/allNodesById'];
    let node = byId[data.id];
    let newStyle = structure.cloneNodeStyle(node);

    dispatch('CHANGE_STYLE', { id: node.id, styleRef: newStyle.id });
    dispatch('sheet/ADD', [newStyle], { root: true });

    commit('UPDATE_NODE_META', data);
  },

  UPDATE_NODE: ({ commit }, data) => {
    commit(UPDATE_NODE, _.cloneDeep(data));
  },

  MOVE_NODE: ({ commit }, data) => {
    commit(MOVE_NODE, data);
    commit('invalidateNodesList');
  },

  ACTIVE_OVERLAYS: ({ commit }, data) => {
    commit('ACTIVE_OVERLAYS', data);
  },

  REORDER_NODE: ({ commit }, data) => {
    commit(REORDER_NODE, data);
    commit('invalidateNodesList');
  },

  DELETE_NODE: ({ commit, dispatch, getters }, data) => {
    let byId = getters['allNodesById'];
    let { id } = data;
    let node = _.get(byId, id, false);
    if (!node) {
      return;
    }

    let { parentId } = node;

    let parentNode = _.get(byId, parentId || 0, false);
    if (!parentNode) {
      return false;
    }

    try {
      if (shouldDisableUi(node)) {
        return false;
      }
    } catch (e) {}
    commit(DELETE_NODE, data);
    commit('invalidateNodesList');
    dispatch('sheet/REFRESH', undefined, { root: true });
  },

  EMPTY_NODE: ({ commit, dispatch }, data) => {
    commit('EMPTY_NODE', data);
    commit('invalidateNodesList');
    dispatch('sheet/REFRESH', undefined, { root: true });
  },

  [SORT_CHILD_NODES]: ({ state, commit }, data) => {
    commit(SORT_CHILD_NODES, data);
    commit('invalidateNodesList');
  },
  updateMeta: ({ commit, dispatch }, data) => {
    commit('updateMeta', data);
  },
};

const mutations = {
  updateMeta(state, { id, meta }) {
  },
  LOAD_PAGES(state, { pages }) {
    state.activePageId = _.get(pages[0], 'id', -1);

    state.pages = pages;
  },

  MARK_PARENTS(state, { id }) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[id];
    markParents(node);
  },

  MARK_NODES(state, modifiedById) {
    Vue.deepSet(state, 'modifiedById', {
      ...state.modifiedById,
      ...modifiedById,
    });
  },

  LINK_NODES(state, nodes) {
    Vue.deepSet(state, 'linkedNodes', { ...state.linkedNodes, ...nodes });
  },

  UPDATE_PARTIAL(state, { pageId, type, data }) {
    let page = _.find(state.pages, { id: pageId });

    _.each(data, (value, key) => {
      _.set(page, ['partials', type, key], _.cloneDeep(value));
    });

    let nodes = _.get(this.getters[`page/nodesByArea`], type, {});
    markParents(nodes);
    structure.updateMeta(nodes, true);
  },

  UPDATE_NODE_META(state, data) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[data.id];
    structure.updateMeta(node);
  },

  CHANGE_STYLE(state, data) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[data.id];
    node.styleRef = data.styleRef;
    structure.updateMeta(node);
    markParents(node, { modified: new Date().getTime() });
  },

  [UPDATE_NODE](state, data) {
    let mergeData = _.get(data, 'mergeData', true);
    let invalidateParents = _.get(data, 'invalidateParents', true);

    let byId = this.getters['page/allNodesById'];
    let node = byId[data.id];

    let isLocal = _.get(data, 'local', false);

    let target = {
      props: _.get(node, 'props', {}),
      style: _.get(node, 'style', {}),
    };

    let targetParent = node;

    if (!isLocal) {
      let stylesById = this.getters['sheet/byId'];
      targetParent = stylesById[node.styleRef];
      target = targetParent;
    }

    if (node) {
      let newValue;
      if (mergeData) {
        newValue = _.merge({}, target, data.changes);
      } else {
        let dataCopy = _.cloneDeep(target);
        _.set(dataCopy, data.path, data.value);
        newValue = dataCopy;
      }

      if (data.unset) {
        let paths = _.castArray(data.unset);
        _.each(paths, path => {
          _.unsetArraySafe(newValue, path);
        });
      }

      if (invalidateParents) {
        markParents(node, { modified: new Date().getTime() });
      }

      if (data.node) {
        _.each(data.node, (value, key) => {
          Vue.set(node, key, value);
        });
      }

      if (isLocal) {
        _.each(newValue, (value, key) => {
          Vue.set(node, key, value);
        });

        structure.updateMetas([node]);
      } else {
        Vue.set(targetParent, 'style', newValue.style);
        Vue.set(targetParent, 'props', newValue.props);
        structure.updateMetas(structure.getNodesWithSameStyle(node));
      }
    }
  },

  [RESERVE_ID](state, data) {
    let type = _.get(data, 'type', 'content');
    if (data && data.id) {
      state.ids[type] = data.id;
    } else {
      if (_.isUndefined(state.ids[type])) {
        Vue.set(state.ids, type, 0);
      }
      state.ids[type]++;
    }
  },
  ASSIGN_PARTIAL(state, { type, id }) {
    let partialsToAssign = _.cloneDeep(state.partialsToAssign);
    _.set(partialsToAssign, [state.activePageId, type], id);
    Vue.set(state, 'partialsToAssign', partialsToAssign);
  },
  ADD_NODE(state, data) {
    let element = JSON.parse(data.element);
    let elements = [];
    if (!_.isArray(element)) {
      elements = [element];
    } else {
      elements = element;
      element = elements[0];
    }

    let byId = this.getters['page/allNodesById'];
    let parentNode = byId[element.parentId];
    let slot = data.slot;

    let after = data.after ? byId[data.after] : null;
    let before = data.before ? byId[data.before] : null;
    let index;

    if (!slot && (data.after || data.before)) {
      const parentSlots = _.get(parentNode, 'slots', {});
      _.each(parentSlots, (slotItems, slotName) => {
        if (!Array.isArray(slotItems)) {
          return;
        }
        slotItems.forEach(slotItemModel => {
          const slotModelId = _.get(slotItemModel, 'id');
          if (slotModelId === data.after || slotModelId === data.before) {
            slot = slotName;
          }
        });
      });
    }
    let holderPath = slot ? `slots.${slot}` : 'children';
    let holder = _.get(parentNode, holderPath, []);

    if (after || before) {
      if (after) {
        index = holder.indexOf(after) + 1;
      }
      if (before) {
        index = holder.indexOf(before);
      }
    } else {
      index =
        _.get(data, 'index', false) !== false ? data.index : holder.length;
    }

    holder.splice(index, 0, ...elements);

    _.set(parentNode, holderPath, holder);

    if (slot) {
      Vue.set(parentNode, 'slots', _.cloneDeep(parentNode.slots));
      structure.updateMeta(parentNode, true);
    } else {
      _.each(elements, element => {
        structure.updateMeta(element, true);
      });
    }

    markParents(element);

    return element;
  },

  invalidateNodesList(state) {
    let nodes = {};
    let dynamicNodes = {};
    let linkedNodes = state.linkedNodes;

    _.each(this.getters['page/nodesByArea'], (item, type) => {
      mapIds(item, nodes, _.identity, vNode => {
        vNode.type = (type + '').match(/^[^\/]+/)[0];
        return vNode;
      });
    });

    _.each(linkedNodes, ({ sourceId, postfix } = {}, destinationId) => {
      let sourceNode = _.get(nodes, sourceId, {});
      mapIds(
        sourceNode,
        dynamicNodes,
        id => {
          return id + postfix;
        },
        vNode => {
          return vNode;
        },
      );
    });

    let maped = _.merge(nodes, dynamicNodes);
    state.nodesById = maped;
    state.nodesUpdatedTrigger++;
  },

  EMPTY_NODE(state, { id, slot = false, all = false, children = false }) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[id];
    markParents(node);

    if (children) {
      Vue.set(node, 'children', []);
    }

    if (slot) {
      Vue.set(node.slots, slot, []);
    }

    if (all) {
      Vue.set(node, 'slots', {});
    }
  },

  [DELETE_NODE](state, { id }) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[id];
    if (node) {
      let parentNode = _.get(byId, node.parentId || 0, false);
      if (parentNode) {
        if (parentNode.children.indexOf(node) != -1) {
          Vue.delete(parentNode.children, parentNode.children.indexOf(node));
        } else {
          _.each(parentNode.slots, slot => {
            if (slot.indexOf(node) != -1) {
              Vue.delete(slot, slot.indexOf(node));
            }
          });
        }


        markParents(parentNode);
      }
    }
  },

  [REORDER_NODE](state, data) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[data.element];
    markParents(node);
    let parentNode = byId[node.parentId || 0];
    parentNode.children.splice(
      data.newIndex,
      0,
      parentNode.children.splice(data.oldIndex, 1)[0],
    );
  },

  [SORT_CHILD_NODES](state, data) {
    let byId = this.getters['page/allNodesById'];
    let parentNode = byId[data.parentId];
    let children = data.children.map(childId => {
      return byId[childId];
    });

    parentNode.children = children;

    markParents(parentNode);
  },

  [MOVE_NODE](state, data) {
    let byId = this.getters['page/allNodesById'];
    let node = byId[data.element];
    let currentParent = byId[node.parentId];
    let currentIndex = _.findIndex(
      currentParent.children,
      model => model.id === node.id,
    );
    let newParentNode = byId[data.parentId || 0];
    let index = data.index;

    if (currentParent !== newParentNode) {
      let newNode = node;
      newNode.parentId = data.parentId;
      newParentNode.children.splice(index, 0, newNode);
      currentParent.children.splice(currentIndex, 1);
    } else {
      currentParent.children.splice(
        index,
        0,
        currentParent.children.splice(currentIndex, 1)[0],
      );
    }
    markParents(currentParent);
    markParents(newParentNode);
  },
};

function getAreaDetails(areaNode) {
  return _.get(areaNode, 'json', {});
}

function getSectionsByArea(byArea) {
  if (_.isEmpty(byArea)) {
    return [];
  }
  let rest = _.omit(byArea, ['header', 'footer']);
  let sectionsList = []
    .concat({
      name: 'header',
      title: 'header',
      id: byArea['header'].id,
      sections: getAreaDetails(byArea['header']),
    })
    .concat(
      _.map(rest, (item, name) => {
        let title = name == 'main' ? 'content' : name;
        return {
          name,
          title,
          id: byArea[name].id,
          sections: getAreaDetails(byArea[name]),
          dynamic: _.get(byArea, [name, 'dynamic'], false),
        };
      }),
    )
    .concat({
      name: 'footer',
      title: 'footer',
      id: byArea['footer'].id,
      sections: getAreaDetails(byArea['footer']),
    });

  return sectionsList;
}
const getters = {
  activePage: (state, getters) => {
    return _.get(getters.pagesById, state.activePageId, null);
  },

  pagesById: state => {
    return _.keyBy(state.pages, 'id');
  },

  activePagePartials: (state, getters) => {
    let partials = _.get(getters.activePage, 'partials', {});
    return partials;
  },

  activePagePartialsModified: (state, getters) => {
    let partials = _.get(getters.activePage, 'partials', {});
    let modified = _.map(partials, (value, key) => {
      return value.json.meta.modified;
    });
    return modified;
  },

  activePagePartialsSimple: (state, getters, rootState) => {
    let id = rootState.activePagePartialsKey;
    return id > 0 ? rootState.__activePagePartials : {};
  },

  activePagePartialsIds: (state, getters) => {
    let partials = getters.activePagePartials;
    return _.map(partials, 'id');
  },

  nodesByAreaInternal: (state, getters) => {
    return state.nodesByArea;
  },

  areaSections: (state, getters) => {
    return getSectionsByArea(getters.activePagePartialsSimple);
  },

  modifiedById: (state, getters) => {
    return state.modifiedById;
  },

  nodesUpdatedTrigger: (state, getters) => {
    return state.nodesUpdatedTrigger;
  },

  nodesByPartialType: (state, getters) => {
    let nodes = {};
    _.each(getters.activePagePartials, (item, index) => {
      let json = _.get(item, 'json', {});
      let type = _.get(json, 'type', index);
      nodes[type] = [].concat(nodes[type]).concat([json]);
    });
    return nodes;
  },

  nodesByArea: (state, getters) => {
    let nodes = {};
    _.each(getters.activePagePartials, (item, type) => {
      let json = _.get(item, 'json', {});
      nodes[type] = json;
    });
    return nodes;
  },

  pageNodes: (state, getters) => {
    let contentNodes = _.get(getters.nodesByArea, 'content', {});
    return contentNodes;
  },

  headerNodes: (state, getters) => {
    return _.get(getters.nodesByArea, 'header', {});
  },
  footerNodes: (state, getters) => {
    return _.get(getters.nodesByArea, 'footer', {});
  },
  byStyleRef: (state, getters) => {
    let nodes = getters.allNodesById;
    let byRef = {};
    byRef = _.groupBy(nodes, 'styleRef');
    return byRef;
  },

  styleRefs: (state, getters) => {
    return _.keys(getters['byStyleRef']);
  },

  allNodesById: (state, getters, rootState) => {
    return state.nodesById;
  },

  allNodesByIdInternal: (state, getters) => {},

  mirroredNodes: (state, getters) => {
    let nodes = _.filter(getters.allNodesById, 'props.internal.mirror');
    return _.groupBy(nodes, 'props.internal.mirror');
  },

  allNodesByComponent: (state, getters) => {
    let nodes = {};
    nodes = _.groupBy(getters.allNodesById, 'name');
    return nodes;
  },

  rootIdsByArea: (state, getters) => {
    let rootIds = {};
    _.each(getters.activePagePartialsSimple, (partial, areaName) => {
      rootIds[areaName] = partial.json.id;
    });
    return rootIds;
  },

  rootId: (state, getters) => {
    return getters.pageNodes.id;
  },
  contentRootId: (state, getters) => {
    return getters.pageNodes.id;
  },
  headerRootId: (state, getters) => {
    return getters.headerNodes.id;
  },
  footerRootId: (state, getters) => {
    return getters.footerNodes.id;
  },
  nextIds: state => {
    return state.ids;
  },

  defaultTypes: state => {
    return state.data.defaultTypes;
  },
  partialsToAssign: state => {
    return state.partialsToAssign;
  },
};

const uiMutations = {
  ACTIVE_OVERLAYS(state, overlays) {
    state.activeOverlays = overlays;
  },

  [SET_SELECTED_NODE_DOM_UUID](state, domUuid = -1) {
    state.selectedNodeDomUuid = domUuid;
  },

  [SET_SELECTED_NODE](state, data) {
    let nodeId,
      domUuid = -1;

    if (_.isObjectLike(data)) {
      nodeId = _.get(data, 'id', -1);
      domUuid = _.get(data, 'domUuid', -1);
    } else {
      nodeId = data;
    }

    let byId = this.getters['page/allNodesById'];

    if (state.selectedNodeId != -1 && byId[state.selectedNodeId]) {
      _.set(byId, state.selectedNodeId + '.meta.ui.isSelected', false);
    }

    if (nodeId != -1 && byId[nodeId]) {
      _.set(byId, nodeId + '.meta.ui.isSelected', true);
    }

    state.selectedNodeDomUuid = domUuid;
    state.selectedNodeId = nodeId;
    this._vm.$emit('selectedNodeId', nodeId);
  },

  [SET_HOVERED_NODE](state, nodeId) {
    if (state.hoveredNodeId != nodeId) {
      state.hoveredNodeId = nodeId;

      if (nodeId != -1) {
        let section = getMainSection(this, nodeId);
        if (section) {
          if (section.id != state.hoveredSectionId) {
            state.hoveredSectionId = section.id;
          }
        } else {
          state.hoveredSectionId = -1;
        }
      } else {
        state.hoveredSectionId = -1;
      }
      let column = getParentOfType(this, nodeId, ELEMENTS.COLUMN);
      if (column) {
        if (column.id != state.hoveredColumnId) {
          state.hoveredColumnId = column.id;
        }
      } else {
        state.hoveredColumnId = -1;
      }
    }
  },
};

const uiGetters = {
  selectedNode: state => {
    return state.selectedNodeId;
  },
  selectedNodeId: state => {
    return state.selectedNodeId;
  },
  selectedNodeDomUuid: state => {
    return state.selectedNodeDomUuid;
  },

  selectedNodeModel(state, getters) {
    let selectionModel =
      state.selectedNodeId !== -1
        ? _.get(getters['allNodesById'], state.selectedNodeId, null)
        : null;
    return selectionModel;
  },

  hoveredNodeId: (state, getters) => {
    return state.hoveredNodeId;
  },

  hoveredSectionId: (state, getters) => {
    return state.hoveredSectionId;
  },
  hoveredColumnId: (state, getters) => {
    return state.hoveredColumnId;
  },
  activeOverlays: (state, getters) => {
    return state.activeOverlays;
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations: {
    ...mutations,
    ...uiMutations,
  },
  getters: {
    ...getters,
    ...uiGetters,
  },
};
