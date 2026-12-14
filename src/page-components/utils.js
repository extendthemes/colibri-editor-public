import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';
import { walkNodeUp } from '@/store/utils';
import { findVueParent } from '@/common/utils';
import { getPreviewElementByModelId } from '@/common/utils/dom';

const sectionLike = {
  [ELEMENTS.SECTION]: true,
  ['hop-hero']: true,
  [ELEMENTS.NAVIGATION]: true,
};

function isSectionLike(name) {
  return _.has(sectionLike, name);
}

function getParentOfType(store, nodeId, type) {
  let byId = store.getters['page/allNodesById'];
  let node = _.get(byId[nodeId], 'name') == type ? byId[nodeId] : false;

  if (!node) {
    walkNodeUp(byId[nodeId], parent => {
      let isOfType = _.get(parent, 'name') == type;
      if (isOfType) {
        node = parent;
        return true;
      }
    });
  }
  return node;
}

export function getDomNodeUniqueId(node) {
  let vUuid = node.getAttribute('v-uuid');
  if (!vUuid) {
    let parentNode = findVueParent(node);
    vUuid = (parentNode && parentNode.getAttribute('v-uuid')) || -1;
  }
  return vUuid;
}

export function applyDomUuid(model, domuuid) {
  return _.extend(model, { domuuid });
}

function getNodeParentModels(node) {
  let models = [];
  while (node && node != document.body) {
    if (node.__vue__ && node.__vue__.model) {
      let model = node.__vue__.model;

      models.push(
        applyDomUuid(
          _.pick(model, ['id', 'name', 'parentId']),
          node.getAttribute('v-uuid'),
        ),
      );

      let isSection = isSectionLike(_.get(model, 'name'));
      if (isSection) {
        break;
      }
    }
    node = node.parentElement;
  }
  return _.reverse(models);
}
function setSelectedNode(store, { domNode, id } = {}) {
  if (id != -1 && !domNode) {
    domNode = getPreviewElementByModelId(id);
  }
  let domUuid = domNode ? getDomNodeUniqueId(domNode) : -1;
  store.dispatch('page/SET_SELECTED_NODE', {
    id,
    domUuid,
  });
}
function setHoveredNode(store, { domNode, id } = {}) {
  store.dispatch('page/SET_HOVERED_NODE', id);

  if (id != -1 && !domNode) {
    domNode = getPreviewElementByModelId(id);
  }
  setActiveOverlays(store, domNode);
}

function setActiveOverlays(store, domNode) {
  let models = getNodeParentModels(domNode);
  store.dispatch('page/ACTIVE_OVERLAYS', models);
}

function getMainSection(store, nodeId) {
  let byId = store.getters['page/allNodesById'];
  let section = null;

  walkNodeUp(
    byId[nodeId],
    node => {
      let isSection = isSectionLike(_.get(node, 'name'));
      if (isSection) {
        section = node;
        return true;
      }
    },
    true,
  );

  if (section) {
    let sectionNode = document.querySelector(`[v-previewId="${section.id}"]`);
    let elNode = document.querySelector(`[v-previewId="${nodeId}"]`);
    if (sectionNode && elNode && !sectionNode.contains(elNode)) {
      return null;
    }
  }

  return section;
}

function encodeShortcodeData(data) {
  return btoa(encodeURIComponent(data));
}
export {
  isSectionLike,
  getMainSection,
  getParentOfType,
  getNodeParentModels,
  setActiveOverlays,
  setHoveredNode,
  setSelectedNode,
  encodeShortcodeData,
};
