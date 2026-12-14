import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

let defaultValue = {
  color: 'rgba(0,0,0,0.5)',
  blur: 10,
  x: 0,
  y: 0,
  enabled: false,
};

let getTextShadowCss = function(options) {
  if (!options.enabled) {
    return {};
  }
  let textShadowOptions = options;
  let computedStyle = {};
  if (
    isNotEmptyButCanBeZero(textShadowOptions.x) &&
    isNotEmptyButCanBeZero(textShadowOptions.y) &&
    isNotEmptyButCanBeZero(textShadowOptions.blur) &&
    isNotEmptyButCanBeZero(textShadowOptions.color)
  ) {
    computedStyle.textShadow = `${textShadowOptions.x}px ${
      textShadowOptions.y
    }px ${textShadowOptions.blur}px 
        ${textShadowOptions.color}`;
  }
  return computedStyle;
};

let textShadow = {
  name: 'textShadow',
  parser(value) {
    let textShadow = _.merge({}, defaultValue, value);
    let style = getTextShadowCss(textShadow);
    return style;
  },
  default: defaultValue,
};

export default textShadow;
