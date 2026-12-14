import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

let minHeightUnits = [
  { label: 'PX', value: 'px' },
  { label: 'VH', value: 'vh' },
];

let minHeightUnitsOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
  vh: {
    min: 0,
    max: 100,
    step: 1,
  },
};

const getMinHeightCss = function(minHeightConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(minHeightConfig.value) &&
    isNotEmptyButCanBeZero(minHeightConfig.unit)
  ) {
    style['min-height'] = `${minHeightConfig.value}${minHeightConfig.unit}`;
  }

  return style;
};

let defaultValue = {
  value: '',
  unit: 'px',
};
let minHeight = {
  name: 'minHeight',
  parser(value) {
    let minHeight = _.merge({}, defaultValue, value);
    let style = getMinHeightCss(minHeight);
    return style;
  },
  minHeightUnits,
  minHeightUnitsOptions,
  default: defaultValue,
};

export default minHeight;
