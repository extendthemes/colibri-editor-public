import { ELEMENTS } from '@/page-components/components-list';
import Vue from 'vue';
import _ from '@/common/utils/lodash';

var jsondiffpatch = require('jsondiffpatch').create({
  propertyFilter: (name, context) => {
    if (
      name == 'children' &&
      _.get(context.left, 'name') == ELEMENTS.WIDGET_AREA &&
      _.get(context.left, 'children', []).length !=
        _.get(context.right, 'children', []).length
    ) {
      return false;
    }
    return true;
  },
});

var collectChildrenPatchFilter = function collectChildrenPatchFilter(context) {
  if (!context || !context.children) {
    return;
  }
  if (context.delta._t) {
    return;
  }
  var length = context.children.length;
  var child = void 0;
  for (var index = 0; index < length; index++) {
    child = context.children[index];
    if (
      Object.prototype.hasOwnProperty.call(context.left, child.childName) &&
      child.result === undefined
    ) {
      Vue.delete(context.left, child.childName);
    } else if (context.left[child.childName] !== child.result) {
      Vue.set(context.left, child.childName, child.result);
    }
  }
  context.setResult(context.left).exit();
};
collectChildrenPatchFilter.filterName = 'collectChildren';

jsondiffpatch.processor.pipes.patch.replace(
  'collectChildren',
  collectChildrenPatchFilter,
);

var arraysCollectChildren = function collectChildrenPatchFilter(context) {
  if (!context || !context.children) {
    return;
  }
  if (context.delta._t !== 'a') {
    return;
  }
  var length = context.children.length;
  var child = void 0;
  for (var index = 0; index < length; index++) {
    child = context.children[index];
    Vue.set(context.left, child.childName, child.result);
  }
  context.setResult(context.left).exit();
};
arraysCollectChildren.filterName = 'arraysCollectChildren';

jsondiffpatch.processor.pipes.patch.replace(
  'arraysCollectChildren',
  arraysCollectChildren,
);

const patchObj = (state, diff) => {
  jsondiffpatch.unpatch(state, diff);
};

export { patchObj, jsondiffpatch };
