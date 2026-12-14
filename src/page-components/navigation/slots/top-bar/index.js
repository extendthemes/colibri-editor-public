import defaultElement from './defaultElement';
import { sectionConfig } from '@/page-components/section/data/config';
import { defaultNodeStructure } from '@/common/node-structure/index';
const WidthTypesEnum = sectionConfig.WidthTypesEnum;

const defaultProps = {
  width: WidthTypesEnum.FULL_WIDTH,
};
const nodeStructure = defaultNodeStructure({
  props: defaultProps,
});
export default {
  default: {
    element: defaultElement,
    nodeStructure,
  },
};

export { defaultElement, nodeStructure };
