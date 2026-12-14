import _ from '@/common/utils/lodash';
import store from '@/store';
import { nextRuleId, nextUuid } from '@/common/utils/uuid';
import {
  cleanNode,
  NodeProps,
  structure,
} from '@/common/node-structure/structure';
import { getNodeDefaultPresetData } from '@/common/node-structure/presets';
import Vue from 'vue';
import { getComponentData } from '@/page-components/base/register/components';
import { prepareContentImport } from '@/common/node-structure/import';
import { replaceTagsWithUrls } from '@/common/utils/nodes';

let _nextPreviewId = 1;
export const nextPreviewId = () => {
  return 'preview-' + _nextPreviewId++;
};

export function getNodeById(nodeId) {
  return _.get(store.getters['page/allNodesById'], nodeId);
}

export function markParents(node, { modified = new Date().getTime() } = {}) {
  let markedNodes = {};
  walkNodeUp(
    node,
    parent => {
      _.set(parent, 'meta.modified', modified);
      _.set(markedNodes, [parent.id], modified);
      if (!parent.parentId) {
        _.set(parent, 'meta.dirty', true);
      }
    },
    true,
  );
  store.dispatch('page/MARK_NODES', markedNodes);
  return markedNodes;
}

function walkNodeUp(node, fct, self = false) {
  if (!node) {
    return;
  }
  if (self) {
    if (fct(node)) {
      return;
    }
  }
  let section = node;
  while (section && section.parentId) {
    section = getNodeById(section.parentId);
    if (!section) {
      return;
    }

    if (fct(section)) {
      return;
    }
  }
}

export function preparePages(pages, { rules }) {
  let styleRules = [];
  let nodes = [];
  let changed = {};
  _.each(pages, function(page, index) {
    _.each(page.partials, function(partial, name) {
      let partialNode = {};
      let partialRules = {};

      if (_.has(partial.json, 'node')) {
        partialNode = _.get(partial.json, 'node');
      } else {
        partialNode = partial.json;
      }


      let shouldUnlinkPage = _.get(partialNode, 'unlinkPage', false);
      if (shouldUnlinkPage) {
        let exportNode = structure.exportNode(partialNode);
        let imported = prepareContentImport(exportNode, { runImport: false });
        partialNode = imported.node;
        styleRules = styleRules.concat(imported.rules);
      }

      _.unset(partialNode, 'unlinkPage');


      let { node, rules: newRules, details } = prepareElements(partialNode, {
        partialId: partial.id,
        nextId: () => {
          return nextUuid(name, partial.id);
        },
      });

      changed = _.merge(changed, details);
      styleRules = styleRules.concat(newRules);

      partial['json'] = node;
      nodes.push(node);
    });
  });

  if (styleRules.length) {
    store.dispatch('sheet/ADD', styleRules, { root: true });
  }
  let changedPartials = Object.keys(_.get(changed, 'partials', {}));
  if (changedPartials.length) {
    store.dispatch('sheet/REMOVE_PARTIALS', changedPartials, { root: true });
  }
  structure.updateMetas(nodes, true);

  return pages;
}


export const extractRules = (vNode, rules) => {
  if (_.isEmpty(vNode)) {
    return;
  }

  if (_.isArray(vNode)) {
    for (var node of vNode) {
      extractRules(node, rules);
    }
  } else {
    let style = {};
    let props = {};
    let styleRef = _.get(vNode, 'styleRef', false);

    let defaultStructure = _.get(vNode, '__nodeDefaultStructure', false);
    if (defaultStructure) {
      let {
        style: sharedStyle,
        localStyle,
        props: sharedProps,
        localProps,
      } = vNode;

      style = sharedStyle;
      props = sharedProps;

      _.set(vNode, 'props', localProps);
      _.set(vNode, 'style', localStyle);
      _.unset(vNode, 'localProps');
      _.unset(vNode, 'localStyle');
      _.unset(vNode, '__nodeDefaultStructure');
    }

    let oldProps = _.get(vNode, structure.oldPropsPath, false);
    if (oldProps) {
      props = _.merge(props, oldProps);
    }

    if (styleRef === false) {
      let nextId = nextRuleId();

      rules.push({
        id: nextId,
        style,
        props,
        type: vNode.name,
        nodeId: vNode.id,
        nodes: [vNode.id],
      });

      _.set(vNode, 'styleRef', nextId);
    }

    _.unset(vNode, structure.oldPropsPath);
    _.unset(vNode, structure.oldStylePath);
  }

  if (vNode.children && vNode.children.length > 0) {
    extractRules(vNode.children, rules);
  }

  if (vNode.slots) {
    _.each(vNode.slots, slot => {
      extractRules(slot, rules);
    });
  }
};

const _prepareElements = (vNode, options) => {
  let { partialId, parentId, nextId, details } = options;

  if (_.isEmpty(vNode)) {
    return null;
  }

  if (_.isArray(vNode)) {
    for (var node of vNode) {
      _prepareElements(node, options);
    }
  } else {
    if (details) {
      _.set(details, ['partials', vNode.partialId], true);
    }
    vNode.id = nextId();
    vNode.parentId = parentId;
    vNode.partialId = partialId;

    _.unset(vNode, 'data.commit');
    _.unset(vNode, 'context');

    if (!vNode.children) {
      vNode.children = [];
    }

    if (!vNode.slots) {
      vNode.slots = {};
    }

    vNode.meta = {
      modified: -1,
      ui: {
        isSelected: false,
        isHovered: false,
        childIsHovered: false,
      },
    };

    let props = _.get(vNode, 'props', {});
    let style = _.get(vNode, 'style', {});

    if (_.isArray(props) && _.isEmpty(props)) {
      _.set(vNode, 'props', {});
    }

    if (_.isArray(style) && _.isEmpty(style)) {
      _.set(vNode, 'style', {});
    }

    if (_.isArray(vNode.slots) && _.isEmpty(vNode.slots)) {
      _.set(vNode, 'slots', {});
    }
  }

  if (vNode.children && vNode.children.length > 0) {
    _prepareElements(vNode.children, { ...options, parentId: vNode.id });
  }

  if (vNode.slots) {
    _.each(vNode.slots, slot => {
      _prepareElements(slot, { ...options, parentId: vNode.id });
    });
  }
  return vNode;
};

const prepareElements = (vNode, { partialId, parentId, nextId } = {}) => {
  let details = {};
  let node = _prepareElements(vNode, { partialId, parentId, nextId, details });

  let rules = [];
  extractRules(vNode, rules);

  return {
    node,
    rules,
    details,
  };
};

export const parseElementForAdd = (newNode, { parentId }) => {
  let element = newNode.element ? newNode.element : newNode;
  let elementCallback = newNode.callback;

  let elementPromise = new Promise((resolve, reject) => {
    let data;
    if (typeof element === 'function') {
      data = element({ parentId });
    } else {
      data = element;
    }
    Promise.resolve(data).then(dataResult => {
      const elementName = _.get(dataResult, 'name', null);
      const componentContentDefaultPreset = getContentDefaultPreset(
        elementName,
      );
      let componentHasContentDefaultPreset = false;
      if (componentContentDefaultPreset) {
        componentHasContentDefaultPreset = true;
        dataResult = componentContentDefaultPreset;
      }
      let newElement = {
        rules: [],
      };

      if (dataResult.node) {
        newElement.node = dataResult.node;
        newElement.rules = _.get(dataResult, 'rules', []);
      } else {
        newElement.node = dataResult;
      }

      let defaultData = null;
      if (!componentHasContentDefaultPreset) {
        defaultData = getNodeDefaultPresetData(newElement.node);
      }
      if (defaultData && defaultData.rules) {
        newElement.rules = []
          .concat(newElement.rules)
          .concat(defaultData.rules);
      }

      if (defaultData && defaultData.props) {
        newElement.node = NodeProps.mergeToNode(
          newElement.node,
          defaultData.props,
        );
      }


      resolve(newElement);
    });
  });

  return { elementPromise, elementCallback };
};
const insertElement = (node, options = {}, insertElementCallback) => {
  let parentId = options.parentId;
  let { elementPromise, elementCallback } = parseElementForAdd(node, {
    parentId,
  });
  elementPromise.then(content => {
    let { node: element, rules } = prepareContentImport(content, {
      parentId,
    });

    store.dispatch(
      'page/ADD_NODE',
      _.merge({}, element, {
        ...options,
        context: { rules },
      }),
    );

    if (typeof insertElementCallback === 'function') {
      insertElementCallback();
    }

    if (typeof elementCallback === 'function') {
      elementCallback();
    }
  });
};
const getDynamicElementForAdd = item => {
  let { name, category, id, value } = item;
  return {
    label: name,
    category,
    id,
    element: cleanNode(JSON.parse(value)),
  };
};

const getContentDefaultElementForAdd = item => {
  let { name, category, id, value } = item;
  return {
    label: name,
    category,
    id,
    element: cleanNode(JSON.parse(value)),
  };
};

const mapIds = (vNode, map, idMap = _.identity, cbk = _.noop) => {
  if (_.isEmpty(vNode)) {
    return;
  }

  if (_.isArray(vNode)) {
    for (var node of vNode) {
      mapIds(node, map, idMap, cbk);
    }
  } else {
    map[idMap(vNode.id)] = vNode;
    if (cbk) {
      map[idMap(vNode.id)] = cbk(vNode);
    }
  }

  if (vNode.children && vNode.children.length > 0) {
    mapIds(vNode.children, map, idMap, cbk);
  }

  if (vNode.slots) {
    _.each(vNode.slots, slot => {
      mapIds(slot, map, idMap, cbk);
    });
  }
};

const checkIfPathValueIsArrayElement = function(value, path) {
  let match1 = null;
  let match2 = null;
  let pathValueIsArrayElement = false;
  match1 = /(.*)(\[(\d+)\]$)/g.exec(path);

  match2 = /(.*)(\.(\d+)$)/g.exec(path);

  let elementParentPath = null;
  let index = null;
  let elementParent = null;
  if (match1) {
    elementParentPath = match1[1];
    index = match1[3];
    elementParent = _.get(value, elementParentPath);
    if (Array.isArray(elementParent)) {
      pathValueIsArrayElement = true;
    }
  }
  if (match2) {
    elementParentPath = match2[1];
    index = match2[3];
    elementParent = _.get(value, elementParentPath);
    if (Array.isArray(elementParent)) {
      pathValueIsArrayElement = true;
    }
  }
  return {
    pathValueIsArrayElement,
    index,
    elementParent,
  };
};

const convertThemeColorsArrayToObject = function(colors) {
  let obj = {};
  colors.forEach((color, index) => {
    obj[index] = color;
  });
  return obj;
};

const getContentDefaultPreset = componentName => {
  let contentDefaultPresets =
    Vue.$mainStore.getters['content/contentDefaultPresets'];
  let defaultPreset = _.get(contentDefaultPresets, componentName, null);
  return _.get(defaultPreset, 'element', null);
};

const getNodeSiblingId = (children, item) => {
  let index = -1;
  children.find((element, elementIndex) => {
    if (element.id === item.id) {
      index = elementIndex;
    }
  });
  return _.get(children, [index > 0 ? --index : 1, 'id']);
};

export {
  mapIds,
  checkIfPathValueIsArrayElement,
  getDynamicElementForAdd,
  getContentDefaultElementForAdd,
  walkNodeUp,
  prepareElements,
  convertThemeColorsArrayToObject,
  getContentDefaultPreset,
  insertElement,
  getNodeSiblingId,
};

