import { defaultNodeStructure } from '@/common/node-structure';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';


const contentSwapStyle = {
  minHeight: {
    value: 200,
    unit: 'px',
  },
};

const contentSwapNormalProp = {
  verticalAlign: VerticalAlignValues.MIDDLE,
};

export const contentSwapDefaultStructure = defaultNodeStructure({
  props: contentSwapNormalProp,
  style: contentSwapStyle,
});
