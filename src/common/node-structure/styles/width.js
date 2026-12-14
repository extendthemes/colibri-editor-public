import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getWidthCss = function(widthConfig) {
  let style = {};
  let important = widthConfig.important ? '!important' : '';
  if (
    isNotEmptyButCanBeZero(widthConfig.value) &&
    isNotEmptyButCanBeZero(widthConfig.unit)
  ) {
    style.width = `${widthConfig.value}${widthConfig.unit} ${important}`;
  }

  return style;
};
let widthUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let widthUnitsOptions = {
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
  unit: 'px',
  important: false,
};
let width = {
  name: 'width',
  parser(value) {
    let width = _.merge({}, defaultValue, value);
    let style = getWidthCss(width);
    return style;
  },
  default: defaultValue,
  widthUnits,
  widthUnitsOptions,
};

export default width;
