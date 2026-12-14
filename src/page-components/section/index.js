import height from '@/common/node-structure/props/custom-height';

let widthItems = [
  { value: 'boxed', label: 'Container' },
  { value: 'full-width', label: 'Full' },
];

let defaultValue = {
  width: 'boxed',
  verticalAlign: 'center',
  height: height.propsDefaultValue,
  showHeader: false,
};

let paddingOptions = {
  min: 0,
  max: 200,
  step: 1,
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let overlapOptions = {
  min: 0,
  max: 200,
  step: 1,
};

export default {
  widthItems,
  defaultValue,
  paddingOptions,
  dimensionsUnits,
  overlapOptions,
};
