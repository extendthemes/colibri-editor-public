import { defaultNodeStructure } from '@/common/node-structure';
import { ELEMENTS } from '@/page-components/components-list';
import commonButtonStructure from './buttons';
import _ from '@/common/utils/lodash';

let background = {
  color: '#03A9F4',
};

let typography = {
  color: 'white',
};

let style = {
  background,
  typography,
};

let localProps = {
  text: 'Action button 1',
};
let nodeStructure = {
  name: ELEMENTS.BUTTON,
  ...defaultNodeStructure({ style, localProps }),
};

let mergedStructure = _.merge({}, commonButtonStructure, nodeStructure);

export default mergedStructure;
