import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

let defaultValue = {
  origin: {
    x: {
      value: 'center',
      customValue: {
        value: 0,
        unit: 'px',
      },
    },
    y: {
      value: 'center',
      customValue: {
        value: 0,
        unit: 'px',
      },
    },
    z: {
      value: 'custom',
      customValue: {
        value: 0,
        unit: 'px',
      },
    },
  },
  translate: {
    x: {
      value: '',
      unit: 'px',
    },
    y: {
      value: '',
      unit: 'px',
    },
    z: {
      value: '',
      unit: 'px',
    },
  },
  scale: {
    x: '',
    y: '',
    z: '',
  },
  rotate: {
    '2d': { value: '', unit: 'deg' },
    x: '',
    y: '',
    z: '',
  },
  skew: {
    x: '',
    y: '',
  },
};

let originOptions = [
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
  { label: 'Center', value: 'center' },
  { label: 'Custom', value: 'custom' },
];

let originXCustomValueUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
  { label: '%', value: '%' },
];
let originYCustomValueUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
  { label: '%', value: '%' },
];
let originZCustomValueUnits = [
  { label: 'PX', value: 'px' },
  { label: 'EM', value: 'em' },
  { label: 'REM', value: 'rem' },
];

let originCustomValueUnitsOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
  em: {
    min: 0,
    max: 50,
    step: 0.1,
  },
  rem: {
    min: 0,
    max: 50,
    step: 0.1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let translateUnits = [{ label: 'px', value: 'px' }, { label: '%', value: '%' }];

let translateUnitsOptions = {
  px: {
    min: -1000,
    max: 1000,
    step: 1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let scaleSettings = {
  min: 0,
  max: 10,
  step: 0.1,
};
let rotateSettings = {
  min: 0,
  max: 360,
  step: 1,
};

let skewSettings = {
  min: 0,
  max: 360,
  step: 1,
};

let getOriginData = function(originOptions, valuePath, customValuePath) {
  let result = '';

  if (_.get(originOptions, valuePath) === 'custom') {
    let originX = {
      value: _.get(originOptions, `${customValuePath}.value`),
      unit: _.get(originOptions, `${customValuePath}.unit`),
    };
    if (isNotEmptyButCanBeZero(originX.value) && originX.unit) {
      result = `${originX.value}${originX.unit}`;
    }
  } else {
    result = _.get(originOptions, valuePath);
  }

  return result;
};

let computeOriginCss = function(originOptions) {
  let transformOrigin = {
    x: getOriginData(originOptions, 'x.value', 'x.customValue'),
    y: getOriginData(originOptions, 'y.value', 'y.customValue'),
    z: getOriginData(originOptions, 'z.value', 'z.customValue'),
  };

  return transformOrigin;
};

let computeTranslateXCss = value => {
  let translateArray = [];
  let translate = '';
  if (!Array.isArray(value)) {
    translateArray = [value];
  } else {
    translateArray = value;
  }
  translateArray.forEach(translateX => {
    let x = {
      value: _.get(translateX, 'value'),
      unit: _.get(translateX, 'unit'),
    };
    if (isNotEmptyButCanBeZero(x.value) && x.unit) {
      translate = `${translate} translateX(${x.value}${x.unit})`;
    }
  });
  return translate;
};
let computeTranslateCss = function(translateOptions) {
  let x = _.get(translateOptions, 'x');
  let translateY = {
    value: _.get(translateOptions, 'y.value'),
    unit: _.get(translateOptions, 'y.unit'),
  };
  let translateZ = {
    value: _.get(translateOptions, 'z.value'),
    unit: _.get(translateOptions, 'z.unit'),
  };

  let translate = '';
  let translateX = computeTranslateXCss(x);
  translate = `${translate} ${translateX}`;

  if (isNotEmptyButCanBeZero(translateY.value) && translateY.unit) {
    translate = `${translate} translateY(${translateY.value}${
      translateY.unit
    })`;
  }
  if (isNotEmptyButCanBeZero(translateZ.value) && translateZ.unit) {
    translate = `${translate} translateZ(${translateZ.value}${
      translateZ.unit
    })`;
  }

  return translate.trim();
};

let computeScaleCss = function(scaleOptions) {
  let scale = '';

  if (isNotEmptyButCanBeZero(_.get(scaleOptions, 'x'))) {
    scale = `${scale} scaleX(${_.get(scaleOptions, 'x')})`;
  }
  if (isNotEmptyButCanBeZero(_.get(scaleOptions, 'y'))) {
    scale = `${scale} scaleY(${_.get(scaleOptions, 'y')})`;
  }
  if (isNotEmptyButCanBeZero(_.get(scaleOptions, 'z'))) {
    scale = `${scale} scaleZ(${_.get(scaleOptions, 'z')})`;
  }
  return scale.trim();
};

let computeRotateCss = function(rotateOptions) {
  let rotate = '';

  if (isNotEmptyButCanBeZero(_.get(rotateOptions, '2d.value'))) {
    rotate = `${rotate} rotate(${_.get(rotateOptions, '2d.value')}${_.get(
      rotateOptions,
      '2d.unit',
    )})`;
  }

  if (isNotEmptyButCanBeZero(_.get(rotateOptions, 'x'))) {
    rotate = `${rotate} rotateX(${_.get(rotateOptions, 'x')}deg)`;
  }
  if (isNotEmptyButCanBeZero(_.get(rotateOptions, 'y'))) {
    rotate = `${rotate} rotateY(${_.get(rotateOptions, 'y')}deg)`;
  }
  if (isNotEmptyButCanBeZero(_.get(rotateOptions, 'z'))) {
    rotate = `${rotate} rotateZ(${_.get(rotateOptions, 'z')}deg)`;
  }
  return rotate.trim();
};

let computeSkewCss = function(skewOptions) {
  let skew = '';

  if (isNotEmptyButCanBeZero(_.get(skewOptions, 'x'))) {
    skew = `${skew} skewX(${_.get(skewOptions, 'x')}deg)`;
  }
  if (isNotEmptyButCanBeZero(_.get(skewOptions, 'y'))) {
    skew = `${skew} skewY(${_.get(skewOptions, 'y')}deg)`;
  }
  return skew.trim();
};

let getTransformCss = function(transformOptions) {
  let transformOrigin = computeOriginCss(_.get(transformOptions, 'origin'));

  let translate = computeTranslateCss(_.get(transformOptions, 'translate'));

  let scale = computeScaleCss(_.get(transformOptions, 'scale'));

  let rotate = computeRotateCss(_.get(transformOptions, 'rotate'));

  let skew = computeSkewCss(_.get(transformOptions, 'skew'));

  let style = {};

  if (
    isNotEmptyButCanBeZero(translate) ||
    isNotEmptyButCanBeZero(scale) ||
    isNotEmptyButCanBeZero(rotate) ||
    isNotEmptyButCanBeZero(skew)
  ) {
    style.transform = `${translate} ${scale} ${rotate} ${skew}`.trim();
  }

  if (
    isNotEmptyButCanBeZero(style.transform) &&
    (isNotEmptyButCanBeZero(transformOrigin.x) ||
      isNotEmptyButCanBeZero(transformOrigin.y) ||
      isNotEmptyButCanBeZero(transformOrigin.z))
  ) {
    style.transformOrigin = `${transformOrigin.x} ${transformOrigin.y} ${
      transformOrigin.z
    }`;
  }
  return style;
};

let transform = {
  name: 'transform',
  parser(value) {
    let transform = _.merge({}, defaultValue, value);
    let style = getTransformCss(transform);
    return style;
  },
  originOptions,
  originXCustomValueUnits,
  originYCustomValueUnits,
  originZCustomValueUnits,
  originCustomValueUnitsOptions,

  translateUnits,
  translateUnitsOptions,

  scaleSettings,

  rotateSettings,

  skewSettings,

  default: defaultValue,
};

export default transform;
