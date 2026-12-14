import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getStrokeCss = function(strokeConfig) {
  let style = {};

  if (isNotEmptyButCanBeZero(strokeConfig.color)) {
    style.stroke = `${strokeConfig.color}`;
  }
  if (isNotEmptyButCanBeZero(strokeConfig.linejoin)) {
    style.strokeLinejoin = `${strokeConfig.linejoin}`;
  }
  if (isNotEmptyButCanBeZero(strokeConfig.linecap)) {
    style.strokeLinecap = `${strokeConfig.linecap}`;
  }
  if (
    isNotEmptyButCanBeZero(strokeConfig.width.value) &&
    isNotEmptyButCanBeZero(strokeConfig.width.unit)
  ) {
    style.strokeWidth = `${strokeConfig.width.value}${strokeConfig.width.unit}`;
  }
  return style;
};

let strokeWitdhhUnits = [
  { label: 'PX', value: 'px' },
  { label: '%', value: '%' },
];

let strokeWidthUnitsOptions = {
  px: {
    min: 1,
    max: 20,
    step: 1,
  },
};

let defaultValue = {
  width: {
    value: '',
    unit: 'px',
  },
  color: '',
  linejoin: 'initial',
  linecap: 'initial',
};
let stroke = {
  name: 'stroke',
  parser(value) {
    let stroke = _.merge({}, defaultValue, value);
    let style = getStrokeCss(stroke);
    return style;
  },
  default: defaultValue,
  strokeWitdhhUnits,
  strokeWidthUnitsOptions,
};

export default stroke;
