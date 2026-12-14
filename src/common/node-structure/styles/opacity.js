import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getOpacityCss = function(opacityConfig) {
  let style = {};
  if (isNotEmptyButCanBeZero(opacityConfig.value)) {
    style.opacity = `${opacityConfig.value}`;
  }

  return style;
};
let opacityUnits = [{ label: '%', value: '%' }];

let opacityUnitsOptions = {
  '%': {
    min: 0,
    max: 1,
    step: 0.1,
  },
};

let defaultValue = {
  value: '',
  unit: '%',
};
let opacity = {
  name: 'opacity',
  parser(value) {
    let opacity = _.merge({}, defaultValue, value);
    let style = getOpacityCss(opacity);
    return style;
  },
  default: defaultValue,
  opacityUnits,
  opacityUnitsOptions,
};

export default opacity;
