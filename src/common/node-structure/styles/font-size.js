import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

const getFontCss = function(fontSizeConfig) {
  let style = {};
  if (
    isNotEmptyButCanBeZero(fontSizeConfig.value) &&
    isNotEmptyButCanBeZero(fontSizeConfig.unit)
  ) {
    style.fontSize = `${fontSizeConfig.value}${fontSizeConfig.unit}`;
  }

  return style;
};
let fontSizeUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let fontSizeUnitsOptions = {
  px: {
    min: 0,
    max: 100,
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
};
let fontSize = {
  name: 'fontSize',
  parser(value) {
    let fontSize = _.merge({}, defaultValue, value);
    let style = getFontCss(fontSize);
    return style;
  },
  default: defaultValue,
  fontSizeUnits,
  fontSizeUnitsOptions,
};

export default fontSize;
