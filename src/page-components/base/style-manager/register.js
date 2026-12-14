import _ from '@/common/utils/lodash';
import styleGroups from '@/common/node-structure/styles';

function addStyleGroup(name, styleGroup) {
  _.set(styleGroups, name, styleGroup);
}

export { addStyleGroup };
