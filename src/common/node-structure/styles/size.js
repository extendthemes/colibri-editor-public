import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getSizeCss = function(sizeConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(sizeConfig.value) &&
    isNotEmptyButCanBeZero(sizeConfig.unit)
  ) {
    const size = `${sizeConfig.value}${sizeConfig.unit}`;
    style.width = size;
    style.height = size;
  }

  return style;
};
let sizeUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let sizeUnitsOptions = {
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
let size = {
  name: 'size',
  parser(value) {
    let size = _.merge({}, defaultValue, value);
    let style = getSizeCss(size);
    return style;
  },
  default: defaultValue,
  sizeUnits,
  sizeUnitsOptions,
};

export default size;
