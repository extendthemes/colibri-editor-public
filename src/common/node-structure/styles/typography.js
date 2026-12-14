import _ from '@/common/utils/lodash';
import { ADD_FONT, FONTS_IN_USE_BY_VALUE } from '@/store/constants';
import store from '@/store';
import { getMarginCss } from './margin';
import { isNotEmptyButCanBeZero } from '@/common/utils';
import { statesById } from '@/common/node-structure/states';
import { getWebFontsById } from '@/common/fonts';

let defaultValue = {
  family: '',
  textAlign: '',
  weight: '',
  size: {
    value: '',
    unit: 'px',
  },
  transform: '',
  style: '',
  decoration: '',
  lineHeight: {
    value: '',
    unit: 'em',
  },
  letterSpacing: {
    value: '',
    unit: 'px',
  },
  color: '',
  margin: {
    top: {
      value: '',
      unit: 'px',
    },
    bottom: {
      value: '',
      unit: 'px',
    },
  },
};

let containerStateDefaults = {
  h1: {},
  h2: {},
  h3: {},
  h4: {},
  h5: {},
  h6: {},

  p: {},
  lead: {},
  a: {},
};

let containerDefaults = {
  ...containerStateDefaults,
};

const headingOptions = [
  { value: '1', label: 'H1' },
  { value: '2', label: 'H2' },
  { value: '3', label: 'H3' },
  { value: '4', label: 'H4' },
  { value: '5', label: 'H5' },
  { value: '6', label: 'H6' },
];

let sizeUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
];

let transformOptions = [
  { label: 'Default', value: '' },
  { label: 'Uppercase', value: 'uppercase' },
  { label: 'Lowercase', value: 'lowercase' },
  { label: 'Capitalize', value: 'capitalize' },
  { label: 'Normal', value: 'none' },
];

let styleOptions = [
  { label: 'Default', value: '' },
  { label: 'Normal', value: 'normal' },
  { label: 'Italic', value: 'italic' },
];

let decorationOptions = [
  { label: 'Default', value: '' },
  { label: 'Underline', value: 'underline' },
  { label: 'Overline', value: 'overline' },
  { label: 'Line Through', value: 'line-through' },
  { label: 'None', value: 'none' },
];

let lineHeightUnits = [
  { label: '__', value: '' },
];

let letterSpacingUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
];

let sizeUnitsOptions = {
  px: {
    min: 0,
    max: 50,
    step: 1,
  },
  em: {
    min: 0,
    max: 10,
    step: 0.1,
  },
  rem: {
    min: 0,
    max: 10,
    step: 0.1,
  },
};

let lineHeightUnitsOptions = {
  '': {
    min: 0,
    max: 10,
    step: 0.1,
  },
};

let letterSpacingUnitsOptions = {
  px: {
    min: 0,
    max: 10,
    step: 1,
  },
  em: {
    min: 0,
    max: 1,
    step: 0.1,
  },
  rem: {
    min: 0,
    max: 1,
    step: 0.1,
  },
};
let marginUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
];
let marginUnitOptions = {
  px: {
    min: 0,
    max: 200,
    step: 1,
  },
  em: {
    min: 0,
    max: 10,
    step: 0.1,
  },
  rem: {
    min: 0,
    max: 10,
    step: 0.1,
  },
};

export function generateOptionsFromWeights(weights) {
  let options = [];
  weights.forEach(weight => {
    if (weight.indexOf('italic') !== -1) {
      return;
    }
    options.push({
      label: weight,
      value: weight,
    });
  });
  return options;
}

export function getFontWeights(fontFamily) {
  try {
    let fonts = store.getters[`site/${FONTS_IN_USE_BY_VALUE}`];
    if (fonts[fontFamily]) {
      return generateOptionsFromWeights(fonts[fontFamily]['weights']);
    }
  } catch (e) {}
  return [];
}

let computeMarginCss = function(marginConfig) {
  return getMarginCss(marginConfig);
};

let unitValueString = obj => {
  if (isNotEmptyButCanBeZero(obj.value) && isNotEmptyButCanBeZero(obj.unit)) {
    return `${obj.value}${obj.unit}`;
  }

  return '';
};

let registerFontFamily = fontFamily => {
  let fonts = getWebFontsById();
  let families = fontFamily.split(/,\s+/g);
  let usedFonts = store.getters[`site/${FONTS_IN_USE_BY_VALUE}`];
  _.each(families, family => {
    let webFont = _.get(fonts, family, false);
    if (webFont && !_.get(usedFonts, family)) {
      store.dispatch(`site/${ADD_FONT}`, {
        fontType: webFont.type,
        font: webFont,
      });
    }
  });
};
let getTypographyCss = function(options, styleManager) {
  let style = {
    ...styleManager.transform(
      _.pick(options, [
        'margin',
        'padding',
        'border',
        'background',
        'boxShadow',
      ]),
      undefined,
      true,
    ),
  };

  if (isNotEmptyButCanBeZero(options.family)) {
    style.fontFamily = options.family;
    registerFontFamily(style.fontFamily);
  }
  if (isNotEmptyButCanBeZero(options.weight)) {
    style.fontWeight = options.weight;
  }
  if (isNotEmptyButCanBeZero(options.style)) {
    style.fontStyle = options.style;
  }
  if (isNotEmptyButCanBeZero(options.decoration)) {
    style.textDecoration = options.decoration;
  }
  if (isNotEmptyButCanBeZero(options.transform)) {
    style.textTransform = options.transform;
  }
  if (
    isNotEmptyButCanBeZero(options.size.value) &&
    isNotEmptyButCanBeZero(options.size.unit)
  ) {
    style.fontSize = `${options.size.value}${options.size.unit}`;
  }
  if (isNotEmptyButCanBeZero(options.lineHeight.value)) {
    style.lineHeight = `${options.lineHeight.value}${options.lineHeight.unit}`;
  }
  if (
    isNotEmptyButCanBeZero(options.letterSpacing.value) &&
    isNotEmptyButCanBeZero(options.letterSpacing.unit)
  ) {
    style.letterSpacing = `${options.letterSpacing.value}${
      options.letterSpacing.unit
    }`;
  }
  if (isNotEmptyButCanBeZero(options.color)) {
    style.color = options.color;
  }
  if (isNotEmptyButCanBeZero(options.textAlign)) {
    style.textAlign = options.textAlign;
  }
  return style;
};

let getSelector = name => {
  switch (name) {
    case 'lead':
      return '& .h-lead p';

    case 'blockquote':
      return '& ' + ['blockquote p'].join(',');

    default:
      return '& ' + name + '';
  }
};

const parseHolders = (typography, styleManager) => {
  let holders = _.omit(typography, ['states']);
  let collected = {};
  _.each(holders, (holderTypography, name) => {
    let normal = _.omit(holderTypography, ['states']);
    let byState = { normal, ...holderTypography.states };

    _.each(byState, (stateTypography, stateName) => {
      let val = _.merge({}, defaultValue, stateTypography);
      _.set(
        collected,
        [getSelector(name, stateName), '&' + statesById[stateName].selector],
        getTypographyCss(val, styleManager),
      );
      delete typography[name];
    });
  });
  return collected;
};

let typography = {
  name: 'typography',
  parser(value) {
    let holders = _.get(value, 'holders', {});
    let holdersTypo = parseHolders(_.cloneDeep(holders), this);

    let textDefault = {};
    if (_.has(holders, 'p')) {
      textDefault = _.cloneDeep(holders.p);
      if (_.has(textDefault, 'margin')) {
        delete textDefault['margin'];
      }
    }

    let nodeTypography = _.merge(
      {},
      defaultValue,
      textDefault,
      _.omit(value, 'holders'),
    );


    let nodeTypo = getTypographyCss(nodeTypography, this);

    return _.merge(nodeTypo, holdersTypo);
  },
  sizeUnits,
  transformOptions,
  styleOptions,
  decorationOptions,
  lineHeightUnits,
  letterSpacingUnits,
  sizeUnitsOptions,
  lineHeightUnitsOptions,
  letterSpacingUnitsOptions,
  marginUnits,
  marginUnitOptions,
  headingOptions,
  default: defaultValue,
  containerDefaults,
};

export default typography;
export { typography, unitValueString };
