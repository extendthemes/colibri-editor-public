import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getLeftCss = function(leftConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(leftConfig.value) &&
    isNotEmptyButCanBeZero(leftConfig.unit)
  ) {
    style.left = `${leftConfig.value}${leftConfig.unit}`;
  }

  return style;
};
let leftUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let leftUnitsOptions = {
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
let left = {
  name: 'left',
  parser(value) {
    let left = _.merge({}, defaultValue, value);
    let style = getLeftCss(left);
    return style;
  },
  default: defaultValue,
  leftUnits,
  leftUnitsOptions,
};

export default left;
