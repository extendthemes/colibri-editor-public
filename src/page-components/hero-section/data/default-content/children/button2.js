import { defaultNodeStructure } from '@/common/node-structure';
import { ELEMENTS } from '@/page-components/components-list';
import commonButtonStructure from '@/page-components/hero-section/data/default-content/children/buttons';
import _ from '@/common/utils/lodash';

let background = {
  color: 'transparent',
};

let typography = {
  color: 'white',
};

let borderCommon = {
  color: 'white',
};
let border = {
  top: borderCommon,
  right: borderCommon,
  bottom: borderCommon,
  left: borderCommon,
};

let backgroundHover = {
  color: 'rgba(255, 255, 255, 0.25)',
};
let borderHoverCommon = {
  color: 'white',
};
let borderHover = {
  top: borderHoverCommon,
  right: borderHoverCommon,
  bottom: borderHoverCommon,
  left: borderHoverCommon,
};
let style = {
  background,
  typography,
  border,
  states: {
    hover: {
      background: backgroundHover,
      border: borderHover,
    },
  },
};

let localProps = {
  text: 'Action button 2',
};

let nodeStructure = {
  name: ELEMENTS.BUTTON,
  ...defaultNodeStructure({ style, localProps }),
};

let mergedStructure = _.merge({}, commonButtonStructure, nodeStructure);

export default mergedStructure;
