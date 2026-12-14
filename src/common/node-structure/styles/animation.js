import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getAnimationCss = function(animationConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(animationConfig.duration.value) &&
    isNotEmptyButCanBeZero(animationConfig.duration.unit)
  ) {
    style.animationDuration = `${animationConfig.duration.value}${
      animationConfig.duration.unit
    }`;
  }
  if (
    isNotEmptyButCanBeZero(animationConfig.delay.value) &&
    isNotEmptyButCanBeZero(animationConfig.delay.unit)
  ) {
    style.animationDelay = `${animationConfig.delay.value}${
      animationConfig.delay.unit
    }`;
  }
  return style;
};
let animationDurationUnits = [{ label: 'Ms', value: 'ms' }];

let animationDurationUnitsOptions = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};

let defaultValue = {
  duration: {
    value: '',
    unit: 'ms',
  },
  delay: {
    value: '',
    unit: 'ms',
  },
};
let animation = {
  name: 'animation',
  parser(value) {
    let animation = _.merge({}, defaultValue, value);
    let style = getAnimationCss(animation);
    return style;
  },
  default: defaultValue,
  animationDurationUnits,
  animationDurationUnitsOptions,
};

export default animation;
