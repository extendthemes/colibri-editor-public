import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getRightCss = function(rightConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(rightConfig.value) &&
    isNotEmptyButCanBeZero(rightConfig.unit)
  ) {
    style.right = `${rightConfig.value}${rightConfig.unit}`;
  }

  return style;
};
let rightUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let rightUnitsOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let defaultValue = {
  value: '',
  unit: '%',
};
let right = {
  name: 'right',
  parser(value) {
    let right = _.merge({}, defaultValue, value);
    let style = getRightCss(right);
    return style;
  },
  default: defaultValue,
  rightUnits,
  rightUnitsOptions,
};

export default right;
