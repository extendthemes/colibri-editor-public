import _ from '@/common/utils/lodash';
import Vue from 'vue';

import {
  getDynamicElementForAdd,
  getContentDefaultElementForAdd,
} from '@/store/utils';

import { ContentMetas as Metas } from '@/store/constants';

const state = {
  sections: [],
  metas: [
    { label: 'Add to insert panel', value: Metas.INSERT_ELEMENT },
    { label: 'Is preset', value: Metas.IS_PRESET },
    { label: 'Is default preset', value: Metas.IS_DEFAULT_PRESET },
    { label: 'Is free', value: Metas.IS_FREE },
  ],
  pages: [],
  presets: [],
  content: [],
  baseTemplateData: {},
  templates: [],
  elements: [],
  userTemplates: [],
};

const actions = {
  LOAD_COLLECTION({ state, commit, rootState }, data) {
    commit('LOAD_COLLECTION', data);
  },
  ADD_ELEMENT({ state, commit, rootState }, data) {
    commit('ADD_ELEMENT', data);
  },
  ADD_TEMPLATES({ state, commit, rootState }, data) {
    commit('ADD_TEMPLATES', data);
  },
  LOAD_USER_TEMPLATES({ state, commit, rootState }, data) {
    commit('LOAD_USER_TEMPLATES', data);
  },
  ADD_USER_TEMPLATE({ state, commit, rootState }, data) {
    commit('ADD_USER_TEMPLATE', data);
  },
  DELETE_USER_TEMPLATE({ state, commit, rootState }, data) {
    commit('DELETE_USER_TEMPLATE', data);
  },
  LOAD_BASE_TEMPLATE_DATA({ state, commit, rootState }, data) {
    commit('LOAD_BASE_TEMPLATE_DATA', data);
  },
};

const mutations = {
  ADD_ELEMENT(state, { element }) {
    let elements = [].concat(state.elements, [element]);
    Object.freeze(elements);
    state.elements = elements;
  },
  ADD_TEMPLATES(state, { templates }) {
    let newTemplates = _.uniq([].concat(state.templates).concat(templates));
    Object.freeze(newTemplates);
    state.templates = newTemplates;
  },
  LOAD_COLLECTION(state, { name, value, reset }) {
    const disabledSectionNames = ['header-carousel-1'];
    let newValue = value.filter(item => {
      if (disabledSectionNames.includes(item.name)) {
        return false;
      }
      return true;
    });
    if (!reset) {
      newValue = _.unionBy(_.clone(state[name]), newValue, 'id');
    }
    Object.freeze(newValue);
    Vue.set(state, name, newValue);
  },
  LOAD_USER_TEMPLATES(state, templates) {
    state.userTemplates = templates;
  },
  ADD_USER_TEMPLATE(state, template) {
    state.userTemplates.push(template);
  },
  DELETE_USER_TEMPLATE(state, templateId) {
    state.userTemplates = state.userTemplates.filter(
      template => template.id !== templateId,
    );
  },
  LOAD_BASE_TEMPLATE_DATA(state, data) {
    state.baseTemplateData = data;
  },
};

const hasContent = item => typeof _.get(item, 'value') === 'string';

const markTemplateSections = (sections, page) => {
  _.each(sections, section => {
    section.site = true;
    section.sectionBaseId = section.name;
    section.category = 'current-template';
    section.page = page;

    let meta = _.get(section, 'meta', []);
    if (!meta.includes(Metas.IS_FREE)) {
      section.pro = true;
    }
  });
};

const getters = {
  dynamicElements: (state, getters) => {
    let items = [];
    _.each(state.content, item => {
      if (
        item.type == 'template' &&
        _.indexOf(item.meta, Metas.INSERT_ELEMENT) != -1 &&
        hasContent(item)
      ) {
        return items.push(getDynamicElementForAdd({ ...item }));
      }
    });
    return items;
  },

  elements: (state, getters) => {
    let els = [].concat(state.elements).concat(getters['dynamicElements']);
    return _.sortBy(els, item => {
      return item.indexGroup && item.index
        ? item.indexGroup * 100 + item.index
        : 1;
    });
  },

  presets: state => {
    let presets = _.filter(state.content, {
      type: 'preset',
    });
    _.each(presets, item => {
      let meta = _.get(item, 'meta', []);
      if (!meta.includes(Metas.IS_FREE)) {
        item.pro = true;
      }
    });
    return presets;
  },

  metas: state => {
    return state.metas;
  },

  presetsByType(state) {
    return _.groupBy(getters.presets(state), 'component');
  },

  defaultPresets: state => {
    let byType = getters.presetsByType(state);

    let defaultsByType = {};

    _.each(byType, (nodes, nodesName) => {
      if (!Array.isArray(nodes)) {
        return;
      }
      nodes.forEach(node => {
        let nodeMetas = _.get(node, 'meta', []);
        if (nodeMetas.includes(Metas.IS_DEFAULT_PRESET) && hasContent(node)) {
          defaultsByType[nodesName] = JSON.parse(node.value);
        }
      });
    });

    return defaultsByType;
  },

  contentByNodeType: state => {
    return _.groupBy(state.content, 'component');
  },
  contentDefaultPresets: (state, getters) => {
    let contentByNodeType = getters['contentByNodeType'];

    let contentDefaultPresetsByNodeType = {};
    _.each(contentByNodeType, (nodes, nodesName) => {
      if (!Array.isArray(nodes)) {
        return;
      }
      nodes.forEach(node => {
        let nodeMetas = _.get(node, 'meta', []);
        if (
          nodeMetas.includes(Metas.IS_PRESET) &&
          nodeMetas.includes(Metas.IS_DEFAULT_PRESET) &&
          hasContent(node)
        ) {
          contentDefaultPresetsByNodeType[
            nodesName
          ] = getContentDefaultElementForAdd(node);
        }
      });
    });

    return contentDefaultPresetsByNodeType;
  },
  sectionComponentsNames: state => {
    return ['hop-section', 'hop-navigation', 'hop-hero'];
  },
  sections: state => {
    let sections = _.filter(state.content, ({ type, component }) => {
      return (
        type == 'template' &&
        _.indexOf(getters.sectionComponentsNames, component) != -1
      );
    });
    return [].concat(sections);
  },

  templates: (state, getters, rootState, rootGetters) => {
    let staticTemplates = state.templates;
    let templates = _.filter(state.content, {
      type: 'template',
    });

    _.each(templates, section => {
      let meta = _.get(section, 'meta', []);
      if (!meta.includes(Metas.IS_FREE)) {
        section.pro = true;
        section.sectionBaseId = section.category;
      }
    });

    templates = templates.concat(getters.templateSpecificSections);

    return staticTemplates.concat(templates);
  },

  templateSpecificSections: (state, getters) => {
    let sections = [];
    _.each(state.baseTemplateData.pages, ({ sections: pageSections }, name) => {
      markTemplateSections(pageSections, name);
      sections = sections.concat(pageSections);
    });

    _.each(
      state.baseTemplateData['free-pages'],
      ({ sections: pageSections }, name) => {
        markTemplateSections(pageSections, name);
        sections = sections.concat(pageSections);
      },
    );
    return sections;
  },

  templateSpecificPages: (state, getters) => {
    return state.baseTemplateData.pages;
  },

  siteTemplates: state => {
    let templates = _.filter(state.content, {
      type: 'site-template',
    });
    return templates;
  },

  contentById: state => {
    let templates = state.content;
    return _.keyBy(templates, 'id');
  },

  pages: state => {
    return state.pages;
  },
  userTemplates: state => {
    return state.userTemplates;
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters,
};
