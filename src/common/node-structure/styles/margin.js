import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const units = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
  { label: '%', value: '%' },

];

const defaultValue = {
  top: {
    value: '',
    unit: 'px',
  },
  right: {
    value: '',
    unit: 'px',
  },
  bottom: {
    value: '',
    unit: 'px',
  },
  left: {
    value: '',
    unit: 'px',
  },
};

const unitsOptions = {
  px: {
    min: -1000,
    max: 1000,
    step: 1,
  },
  em: {
    min: -30,
    max: 30,
    step: 0.1,
  },
  rem: {
    min: -30,
    max: 30,
    step: 0.1,
  },
  '%': {
    min: -100,
    max: 100,
    step: 1,
  },
};

export const getMarginCss = function(margin) {
  if (!margin) {
    return {};
  }
  let props = {};
  for (let prop in margin) {
    if (prop.match(/^_/)) {
      continue;
    }
    let value = margin[prop];
    if (value) {
      let val = value;
      if (
        _.isObject(value) &&
        isNotEmptyButCanBeZero(value.unit) &&
        isNotEmptyButCanBeZero(value.value)
      ) {
        val = value.value + value.unit;
        props['margin-' + prop] = val;
      }
    }
  }
  return props;
};

let margin = {
  name: 'margin',
  parser(value) {
    let margin = _.merge({}, defaultValue, value);

    let style = getMarginCss(margin);

    return style;
  },
  units,
  unitsOptions,
  default: defaultValue,
};

export default margin;
