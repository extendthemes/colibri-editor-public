import { nodeStructure as baseNodeStructure } from '@/page-components/scroll-to/defaults';
import { defaultNodeStructure } from '@/common/node-structure/index';
import { ELEMENTS } from '@/page-components/components-list';
import _ from '@/common/utils/lodash';
import { PROPERTIES } from '@/page-components/scroll-to';
const PROPS = PROPERTIES.PROPS;

const DEFAULT_ELEMENT = {
  name: ELEMENTS.DOWN_ARROW,
  slots: {
    button: [
      {
        name: ELEMENTS.DOWN_ARROW_SCROLL_BUTTON_GROUP,
        children: [{ name: ELEMENTS.DOWN_ARROW_SCROLL_BUTTON }],
      },
    ],
    icon: [
      {
        name: ELEMENTS.DOWN_ARROW_SCROLL_ICON,
      },
    ],
  },
};

let style = {
  bottom: {
    unit: 'px',
    value: '',
  },
};

let props = {
  animation: PROPS.ANIMATION.VALUES.BOUNCE,
  type: PROPS.TYPE.VALUES.ICON,
};

let nodeStructure = _.merge(
  {},
  baseNodeStructure,
  defaultNodeStructure({
    style,
    props,
  }),
);

export { DEFAULT_ELEMENT, nodeStructure };
