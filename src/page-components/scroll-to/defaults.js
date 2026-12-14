import { defaultNodeStructure } from '@/common/node-structure/index';
import { PROPERTIES } from '@/page-components/scroll-to';
import { ELEMENTS } from '@/page-components/components-list';
const PROPS = PROPERTIES.PROPS;

let props = {
  animation: PROPS.ANIMATION.VALUES.NONE,
  type: PROPS.TYPE.VALUES.ICON,
};

let nodeStructure = defaultNodeStructure({
  props,
});

export { nodeStructure };
