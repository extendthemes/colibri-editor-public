import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getHeightCss = function(heightConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(heightConfig.value) &&
    isNotEmptyButCanBeZero(heightConfig.unit)
  ) {
    style['max-height'] = `${heightConfig.value}${heightConfig.unit}`;
  }

  return style;
};
let heightUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let heightUnitsOptions = {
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
let height = {
  name: 'maxHeight',
  parser(value) {
    let height = _.merge({}, defaultValue, value);
    let style = getHeightCss(height);
    return style;
  },
  default: defaultValue,
  heightUnits,
  heightUnitsOptions,
};

export default height;
