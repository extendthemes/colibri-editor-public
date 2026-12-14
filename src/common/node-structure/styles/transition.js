import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getTransitionCss = function(transitionConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(transitionConfig.duration.value) &&
    isNotEmptyButCanBeZero(transitionConfig.duration.unit)
  ) {
    style.transitionDuration = `${transitionConfig.duration.value}${
      transitionConfig.duration.unit
    }`;
  }
  if (
    isNotEmptyButCanBeZero(transitionConfig.delay.value) &&
    isNotEmptyButCanBeZero(transitionConfig.delay.unit)
  ) {
    style.transitionDelay = `${transitionConfig.delay.value}${
      transitionConfig.delay.unit
    }`;
  }
  return style;
};
let transitionDurationUnits = [{ label: 's', value: 's' }];

let transitionDurationUnitsOptions = {
  min: 0,
  max: 5,
  step: 0.1,
};

let transitionDelayUnitsOptions = {
  min: 0,
  max: 5,
  step: 0.1,
};

let defaultValue = {
  duration: {
    value: '1',
    unit: 's',
  },
  delay: {
    value: '',
    unit: 's',
  },
};
let transition = {
  name: 'transition',
  parser(value) {
    let transition = _.merge({}, defaultValue, value);
    let style = getTransitionCss(transition);
    return style;
  },
  default: defaultValue,
  transitionDurationUnits,
  transitionDurationUnitsOptions,
  transitionDelayUnitsOptions,
};

export default transition;
