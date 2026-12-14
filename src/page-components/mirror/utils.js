import store from '@/store';
import _ from '@/common/utils/lodash';

const isEmptyMirror = node => {
  let mirroredNodes = store.getters['page/mirroredNodes'];
  let source = _.get(node, 'props.source');
  let inner = _.get(node, 'props.inner');

  let component = _.get(mirroredNodes, `${source}`, []);
  if (component.length) {
    if (inner) {
      let children = _.get(component[0], `children`, []);
      if (children.length) {
        return false;
      }
    } else {
      return false;
    }
  }

  return true;
};

export { isEmptyMirror };
