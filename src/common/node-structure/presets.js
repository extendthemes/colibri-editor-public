import {
  denormalizeProps,
  normalizeProps,
} from '@/common/node-structure/utils/normalize';
import _ from '@/common/utils/lodash';
import {
  getNodeContentProps,
  getNodeProps,
  structure,
} from '@/common/node-structure/structure';
import store from '@/store';
import { nextRuleId } from '@/common/utils/uuid';
import Vue from 'vue';
const applyNodeContentProps = (node, props) => {
  let { local: nodeProps } = getNodeProps(node);
  let contentPaths = getNodeContentProps(node);
  let propsByMedia = normalizeProps(props);
  let oldProp;
  _.each(contentPaths, path => {
    _.each(propsByMedia, props => {
      oldProp = _.get(nodeProps, path);
      if (!_.isUndefined(oldProp)) {
        _.set(props, path, oldProp);
      }
    });
  });
  return denormalizeProps(propsByMedia);
};

const extractPresetData = (toNode, preset) => {
  let { rules, node } = preset;
  let nodeRules = [];

  _.each(rules, rule => {

    if (_.indexOf(rule.nodes, node.id) != -1) {
      rule.id = nextRuleId();
      rule.nodeId = toNode.id;
      rule.nodes = [toNode.id];
      toNode.styleRef = rule.id;
      nodeRules.push(rule);
    }
  });

  let localProps = {};
  if (node) {
    let { local: nodeProps } = structure.getNodeProps(node);
    localProps = applyNodeContentProps(toNode, nodeProps);
  }

  return {
    props: localProps,
    rules: nodeRules,
  };
};

const applyPreset = (toNode, preset) => {
  let { rules, props } = extractPresetData(toNode, preset);

  if (rules.length) {
    store.dispatch('sheet/ADD', rules);
  }

  store.dispatch('page/CHANGE_STYLE', {
    id: toNode.id,
    styleRef: toNode.styleRef,
  });
};

const getNodeDefaultPreset = ({ name }) => {
  let defaultPresets = Vue.$mainStore.getters['content/defaultPresets'];
  let defaultPreset = _.get(defaultPresets, name, false);
  return _.cloneDeep(defaultPreset);
};

const getNodeDefaultPresetData = node => {
  let preset = getNodeDefaultPreset(node);
  if (preset) {
    return extractPresetData(node, preset);
  }
  return false;
};

const extractPresetFromNode = node => {
  let rules = [structure.getNodeRule(node)];

  let presetNode = structure.cleanNode(node);

  _.unset(presetNode, 'children');
  _.unset(presetNode, 'slots');

  let value = {
    node: presetNode,
    rules,
  };

  return value;
};

export {
  applyNodeContentProps,
  extractPresetData,
  applyPreset,
  getNodeDefaultPreset,
  getNodeDefaultPresetData,
  extractPresetFromNode,
};

const presets = {
  applyNodeContentProps,
  extractPresetData,
  applyPreset,
  getNodeDefaultPreset,
};

export { presets };
