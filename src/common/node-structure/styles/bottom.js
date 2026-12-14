import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getBottomCss = function(bottomConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(bottomConfig.value) &&
    isNotEmptyButCanBeZero(bottomConfig.unit)
  ) {
    style.bottom = `${bottomConfig.value}${bottomConfig.unit}`;
  }

  return style;
};
let bottomUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let bottomUnitsOptions = {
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
let bottom = {
  name: 'bottom',
  parser(value) {
    let bottom = _.merge({}, defaultValue, value);
    let style = getBottomCss(bottom);
    return style;
  },
  default: defaultValue,
  bottomUnits,
  bottomUnitsOptions,
};

export default bottom;
