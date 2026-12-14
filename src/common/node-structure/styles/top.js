import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getTopCss = function(topConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(topConfig.value) &&
    isNotEmptyButCanBeZero(topConfig.unit)
  ) {
    style.top = `${topConfig.value}${topConfig.unit}`;
  }

  return style;
};
let topUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let topUnitsOptions = {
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
let top = {
  name: 'top',
  parser(value) {
    let top = _.merge({}, defaultValue, value);
    let style = getTopCss(top);
    return style;
  },
  default: defaultValue,
  topUnits,
  topUnitsOptions,
};

export default top;
