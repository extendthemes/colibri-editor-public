import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getCustomDimensionsCss = function(dimensions) {
  let style = {};

  if (
    isNotEmptyButCanBeZero(dimensions.width.value) &&
    isNotEmptyButCanBeZero(dimensions.width.unit)
  ) {
    style.width = `${dimensions.width.value}${dimensions.width.unit}`;
  }

  if (
    isNotEmptyButCanBeZero(dimensions.height.value) &&
    isNotEmptyButCanBeZero(dimensions.height.unit)
  ) {
    style.height = `${dimensions.height.value}${dimensions.height.unit}`;
  }

  return style;
};

let defaultValue = {
  width: {
    value: '',
    unit: 'px',
  },
  height: {
    value: '',
    unit: 'px',
  },
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let dimensionsUnitOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
};

let customDimensions = {
  name: 'contentCustomDimensions',
  parser(value) {
    let dimensions = _.merge({}, defaultValue, value);
    let style = getCustomDimensionsCss(dimensions);
    return style;
  },
  default: defaultValue,
  dimensionsUnits,
  dimensionsUnitOptions,
};

export default customDimensions;
