import store from '@/store';
import _ from '@/common/utils/lodash';
import { getNodeSettings } from '@/common/node-structure/settings';
import Vue from 'vue';
import { mergeProps, mergeStyle } from '@/common/node-structure/utils/merge';
import { nextRuleId } from '@/common/utils/uuid';
import { walkNode } from '@/common/node-structure/utils/walk-nodes';

export const getNodeStyle = (node = {}) => {
  let rule = getNodeRule(node);
  let local = _.get(node, structure.stylePath, {});
  return { shared: rule.style, local };
};

export const getNodeProps = (node = {}) => {
  let rule = getNodeRule(node);
  let local = _.get(node, structure.propsPath, {});
  return { shared: rule.props, local };
};

export const getOldNodeProps = node => {
  let normalPath = structure.oldPropsPath;
  let props = _.get(node, normalPath, {});
  return props;
};

export const getNodeRule = ({ styleRef } = {}, context = {}) => {
  let rules = _.get(context, 'rulesById', false);
  if (rules === false) {
    rules = store.getters['sheet/byId'];
  }
  let rule = _.get(rules, styleRef, {});
  return rule;
};

export const cleanNode = (node, clone = true) => {
  let cleanedNode = clone ? _.cloneDeep(node) : node;
  walkNode(cleanedNode, currentNode => {
    _.unset(currentNode, 'meta');
  });
  return cleanedNode;
};

const exportNode = (node, context = {}) => {
  return _.cloneDeep({
    rules: collectStyleRules(node, context),
    node: cleanNode(node),
  });
};

export const collectStyleRules = (node, context = {}) => {
  let rules = [];

  let nodes = node;
  if (!_.isArray(nodes)) {
    nodes = [nodes];
  }

  _.each(nodes, vNode => {
    walkNode(vNode, currentNode => {
      rules.push(getNodeRule(currentNode, context));
    });
  });

  return _.uniqBy(rules, 'id');
};

export const cloneNodeStyle = node => {
  let newRef = nextRuleId();
  let style = getNodeRule(node);
  let newStyle = _.cloneDeep(style);
  newStyle.id = newRef;
  newStyle.nodeId = node.id;
  newStyle.nodes = [node.id];
  return newStyle;
};

export const getNodesWithSameStyle = ({ styleRef } = {}) => {
  let nodes = store.getters['page/byStyleRef'];
  return _.get(nodes, styleRef, []);
};

const getStyledComponentSelector = (node, name) => {
  let styledComponents = getStyledComponents(node);

  let searchFor = {
    name,
  };

  if (name == 'default') {
    searchFor = {
      value: '',
    };
  }

  let descendantData = _.find(styledComponents, searchFor);

  if (descendantData && descendantData.selector) {
    return descendantData.selector;
  } else {
    return false;
  }
};

export { getStyledComponentSelector };
export const getDefaultStyledComponent = node => {
  if (node) {
    let defaultStyle = _.find(getStyledComponents(node), { default: true });
    if (defaultStyle) {
      return defaultStyle.value;
    }
  }
  return '';
};

export const getStyledComponent = (node, filter, defaultValue) => {
  let found = _.find(getStyledComponents(node), filter);
  if (_.isUndefined(found)) {
    return defaultValue;
  }
  return found;
};

export const getStyledComponentWithBgWrapper = node => {
  return _.find(getStyledComponents(node), {
    backgroundWrapper: true,
  });
};
export const getStyledComponentData = ({
  node,
  styledComponent,
  path,
  defaultValue,
}) => {
  let styledComponentData;
  if (node) {
    styledComponentData = _.find(getStyledComponents(node), {
      name: styledComponent,
    });
  }

  if (path) {
    return _.get(styledComponentData, path, defaultValue);
  } else {
    return styledComponentData;
  }
};
export const getNodeContentProps = ({ name }) => {
  let contentProps = getNodeSettings({
    name,
  })['contentProps'];

  return contentProps;
};

export const getStyledComponents = ({ name }) => {
  let styledComponents = getNodeSettings({
    name,
  })['styledComponents'];

  return styledComponents;
};

const getOldDefaultStyle = ({ name }) => {
  let nodeSettings = getNodeSettings({ name });
  let nodeStructure = _.get(nodeSettings, 'nodeStructure');
  return extractDataFromDefaultStructure(nodeStructure).oldStyle;
};

const getDefaultStyle = ({ name }) => {
  let nodeSettings = getNodeSettings({ name });
  let nodeStructure = _.get(nodeSettings, 'nodeStructure');
  return extractDataFromDefaultStructure(nodeStructure).style;
};

const getNodeSetting = (name, setting, defaultValue = '') => {
  let nodeSettings = getNodeSettings({ name });
  let nodeSetting = _.get(nodeSettings, setting, defaultValue);
  return nodeSetting;
};
export const getDefaultProps = ({ name }) => {
  let nodeSettings = getNodeSettings({ name });
  let nodeStructure = _.get(nodeSettings, 'nodeStructure');
  return extractDataFromDefaultStructure(nodeStructure).props;
};

export const extractDataFromDefaultStructure = node => {
  return _.merge(
    {},
    {
      props: {
        shared: _.get(node, 'props', {}),
        local: _.get(node, 'localProps', {}),
      },

      style: {
        shared: _.get(node, 'style', {}),
        local: _.get(node, 'localStyle', {}),
      },

      oldStyle: {
        shared: _.get(node, 'oldStyle', {}),
      },
    },
  );
};

export const updateMetas = (nodes, deep = false) => {
  _.each(nodes, node => {
    updateMeta(node, deep);
  });
};

export const _updateMeta = (node, collector = {}) => {
  let modified = new Date().getTime();
  let newMeta = _.omit(node.meta, 'merge');
  _.set(newMeta, 'modified', modified);
  _.set(Vue.$app, ['metas', node.id], mergeNode(node));
  Vue.set(node, 'meta', newMeta);
};

export const getNodeMerge = node => {
  if (!node) {
    return {};
  }
  return _.get(Vue.$app, ['metas', node.id], {});
};

export const getNodeMeta = node => {
  let merge = getNodeMerge(node);
  return {
    meta: {
      merge,
    },
  };
};

export const updateMeta = (node, deep = false) => {
  if (deep) {
    walkNode(node, nNode => {
      _updateMeta(nNode);
    });
  } else {
    _updateMeta(node);
  }
};

const cleanOptions = {
  emptyArrays: true,
  emptyObjects: true,
  emptyStrings: false,
  nullValues: true,
  undefinedValues: true,
};
export const mergeNode = node => {
  let nodeSettings = getNodeSettings(node);
  let nodeStates = _.get(nodeSettings, 'states');
  let { styledComponents } = nodeSettings;

  let statesByComponent = {};
  _.each(styledComponents, value => {
    statesByComponent[value.name] = value.states;
  });

  let props = mergeProps(node);
  let style = mergeStyle(node, { states: nodeStates, statesByComponent });

  return {
    style,
    props,
  };
};

const structure = {
  localStyle: 'localStyle',
  localProps: 'localProps',
  propsPath: 'props',
  stylePath: 'style',
  oldPropsPath: 'data.props.h.props',
  oldStylePath: 'data.props.h.style',
  getStyledComponents,
  getDefaultStyledComponent,
  cloneNodeStyle,
  getNodeStyle,
  getNodeProps,
  getNodesWithSameStyle,
  mergeNode,
  collectStyleRules,
  getDefaultStyle,
  getDefaultProps,
  updateMetas,
  updateMeta,
  cleanNode,
  getNodeRule,
  exportNode,
  getOldDefaultStyle,
};

const NodeProps = {
  path: structure.propsPath,
  mergeToNode(node, props) {
    let oldProps = _.get(node, NodeProps.path, {});
    let newProps = _.merge(oldProps, props);
    _.set(node, NodeProps.path, newProps);
    return node;
  },
};

export { structure, NodeProps, getNodeSetting };
