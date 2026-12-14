import _ from '@/common/utils/lodash';

const walkNode = function(vNode, callbackFc) {
  if (_.isEmpty(vNode)) {
    return;
  }

  if (_.isPlainObject(vNode)) {
    callbackFc(vNode);
  }

  if (_.isArray(vNode)) {
    for (var node of vNode) {
      walkNode(node, callbackFc);
    }
  }

  if (vNode.children && vNode.children.length > 0) {
    walkNode(vNode.children, callbackFc);
  }

  if (vNode.slots) {
    _.each(vNode.slots, slot => {
      walkNode(slot, callbackFc);
    });
  }
};

export default walkNode;
export { walkNode };
