import linkConfig from '@/common/node-structure/props/link-control';
import buttonWidth from './content/button-width';
import {
  HorizontalAlignProp,
  HorizontalAlignValues,
} from '@/common/node-structure/props/horizontal-align';

import _ from '@/common/utils/lodash';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);


let defaultValue = {
  buttonWidth: buttonWidth.propsDefaultValue,
  iconPosition: 'before',
  showIcon: false,
  buttonSize: 'medium',
  horizontalAlign: HorizontalAlignProp.HorizontalAlignValues.CENTER,
};

let defaultLocalProps = {
  text: 'button text',
  link: linkDefaultValue,
  iconName: 'font-awesome/star',
  iconType: 'svg',
  preserveSpace: {
    text: false,
  },
};

let contentProps = [];

let borderThickenessOptions = {
  min: 0,
  max: 10,
  step: 1,
};

let borderRadiusOptions = {
  min: 0,
  max: 300,
  step: 1,
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let sizeIconOptions = {
  min: 0,
  max: 30,
  step: 1,
};

let spaceIconOptions = {
  min: 0,
  max: 50,
  step: 1,
};

let positionIconOption = [
  { label: 'After', value: 'after' },
  { label: 'Before', value: 'before' },
];

let horizontalPaddingOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let verticalPaddingOptions = {
  min: 0,
  max: 30,
  step: 1,
};

let buttonSizeValues = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
  CUSTOM: 'custom',
};

let buttonSizeOptions = [
  { label: 'Small', value: buttonSizeValues.SMALL },
  { label: 'Medium', value: buttonSizeValues.MEDIUM },
  { label: 'Large', value: buttonSizeValues.LARGE },
  { label: 'Custom', value: buttonSizeValues.CUSTOM },
];

let config = {
  defaultValue,
  defaultLocalProps,
  contentProps,
  borderThickenessOptions,
  borderRadiusOptions,
  dimensionsUnits,
  sizeIconOptions,
  positionIconOption,
  spaceIconOptions,
  horizontalPaddingOptions,
  verticalPaddingOptions,
  buttonSizeOptions,
  buttonSizeValues,
};

export { config as buttonConfig };
export default config;
