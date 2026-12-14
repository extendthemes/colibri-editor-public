import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getWidthCss = function(widthConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(widthConfig.value) &&
    isNotEmptyButCanBeZero(widthConfig.unit)
  ) {
    style['max-width'] = `${widthConfig.value}${widthConfig.unit}`;
  }

  return style;
};

let widthUnitsOptions = {
  ch: {
    min: 0,
    max: 1000,
    step: 1,
  },
};

let defaultValue = {
  value: '10',
  unit: 'ch',
};
let height = {
  name: 'maxWidth',
  parser(value) {
    let height = _.merge({}, defaultValue, value);
    let style = getWidthCss(height);
    return style;
  },
  default: defaultValue,
  widthUnitsOptions,
};

export default height;
