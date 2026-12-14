import linkConfig from '../../common/node-structure/props/link-control';
import horizontalAlignConfig from '../../common/node-structure/props/horizontal-align';
import _ from '@/common/utils/lodash';

let linkCustomValue = {};
let linkDefaultValue = _.merge({}, linkConfig.defaultValue, linkCustomValue);

let horizontalAlignCustomValue = 'center';
let horizontalAlignDefaultValue = horizontalAlignCustomValue
  ? horizontalAlignCustomValue
  : horizontalAlignConfig.defaultValue;

let defaultValue = {
  horizontalAlign: horizontalAlignDefaultValue,
};

let defaultLocalProps = {
  name: 'font-awesome/star',
  type: 'svg',
  link: linkDefaultValue,
};

let sizeConfig = {
  min: 0,
  max: 300,
  step: 1,
};

let degOption = {
  min: 0,
  max: 360,
  step: 1,
};

let paddingOptions = {
  min: 0,
  max: 100,
  step: 1,
};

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

let degUnits = [{ label: 'Deg', value: 'deg' }];

let typeOptions = [
  { label: 'SVG', value: 'svg' },
  { label: 'Font', value: 'font' },
];

let alignOptions = [
  { label: 'Left', value: 'justify-content-start' },
  { label: 'Center', value: 'justify-content-center' },
  { label: 'Right', value: 'justify-content-end' },
];

const contentProps = ['name', 'type', 'link'];
export default {
  contentProps,
  defaultValue,
  typeOptions,
  alignOptions,
  sizeConfig,
  dimensionsUnits,
  degOption,
  degUnits,
  paddingOptions,
  borderThickenessOptions,
  borderRadiusOptions,
  defaultLocalProps,
};
