import { defaultNodeStructure } from '@/common/node-structure';
import { VerticalAlignValues } from '@/common/node-structure/props/vertical-align';
import linkConfig from '@/common/node-structure/props/link-control';
import _ from '@/common/utils/lodash';
import { HorizontalAlignValues } from '@/common/node-structure/props/horizontal-align';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

const contentSwapHoverProp = {
  position: 'centerCenter',
  show: true,
  horizontalAlign: HorizontalAlignValues.CENTER,
  verticalAlign: VerticalAlignValues.MIDDLE,
};

const contentSwapHoverLocalProp = {
  link: linkDefaultValue,
};

const contentSwapHoverStyle = {
  height: {
    value: 100,
    unit: '%',
  },
  width: {
    value: 100,
    unit: '%',
  },
  top: {
    value: 0,
    unit: '%',
  },
  left: {
    value: 0,
    unit: '%',
  },
};

export const contentSwapHoverStructure = defaultNodeStructure({
  style: contentSwapHoverStyle,
  props: contentSwapHoverProp,
  localProps: contentSwapHoverLocalProp,
});
