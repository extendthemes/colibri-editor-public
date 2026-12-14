import _ from '@/common/utils/lodash';
import { nextRuleId } from '@/common/utils/uuid';
import { walkNode } from '@/common/node-structure/utils/walk-nodes';
import { getComponentData } from '@/page-components/base/register/components';

const cleanRule = rule => {
  return rule;
};
const cleanNode = node => {
  if (_.has(node, 'context')) {
    delete node.context;
  }
};
const prepareContentImport = (
  { rules, node },
  { runImport = true, parentId, localImport = false } = {},
) => {
  let rulesById = _.keyBy(rules, 'id');
  let mapedRules = {};

  walkNode(node, currentNode => {
    cleanNode(currentNode);
    let rule = _.get(rulesById, currentNode.styleRef, false);
    if (rule !== false) {
      if (!mapedRules[currentNode.styleRef]) {
        mapedRules[currentNode.styleRef] = nextRuleId();
      }
      rule.id = mapedRules[currentNode.styleRef];
      delete rule.nodeId;
      rule.nodes = [];
      cleanRule(rule);
      currentNode.styleRef = rule.id;
    }

    if (runImport) {
      let componentData = getComponentData(currentNode.name);

      if (_.isFunction(componentData.onImport)) {
        componentData.onImport(currentNode, rules, { parentId, localImport });
      }
    }
  });

  return {
    node,
    rules,
  };
};

export { prepareContentImport, cleanNode };
