import _ from '@/common/utils/lodash';
import { walkNode } from '@/common/node-structure/utils/walk-nodes';

let exportStore = {};

function updateExport(key, value, { partialId, id }) {
  _.set(exportStore, [partialId, id, key], value);
}

function generatePartialMeta({ json, id }) {
  let partialExport = _.get(exportStore, id, {});
  let meta = {};
  let styles = [];
  if (!_.isEmpty(partialExport)) {
    walkNode(json, item => {
      _.each(partialExport[item.id], (value, key) => {
        if (!_.isEmpty(value)) {
          _.set(meta, [item.id, key], value);
        }
      });
      styles.push(item.styleRef);
    });
  }
  _.set(meta, ['styleRefs'], styles);
  return meta;
}

export { updateExport, generatePartialMeta };
