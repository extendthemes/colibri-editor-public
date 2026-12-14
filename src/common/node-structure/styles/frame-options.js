import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils';

let defaultValue = {
  type: 'border',
  color: '#000000',
  offsetTop: {
    value: '15',
    unit: '%',
  },
  offsetLeft: {
    value: '5',
    unit: '%',
  },
  width: {
    value: '100',
    unit: '%',
  },
  height: {
    value: '100',
    unit: '%',
  },
  thickness: {
    value: '10',
    unit: 'px',
  },
  enabledFrameOption: false,
  showFrameOverImage: false,
  showFrameShadow: false,
};

let typeOptions = [
  { label: 'Border', value: 'border' },
  { label: 'Background', value: 'background' },
];
let offsetUnitOptions = {
  '%': {
    min: -100,
    max: 100,
    step: 1,
  },
};
let widthUnitOptions = {
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};
let heightUnitOptions = {
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let thicknessUnitOptions = {
  px: {
    min: 1,
    max: 50,
    step: 1,
  },
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];
let procentUnits = [{ label: '%', value: '%' }];
let offsetUnits = [{ label: '%', value: '%' }];

function computeTranslate(translateType, data) {
  let translate = '';
  if (isNotEmptyButCanBeZero(data.value) && isNotEmptyButCanBeZero(data.unit)) {
    translate = `${translateType}(${data.value}${data.unit})`;
  }

  return translate;
}

const getFrameOptionsCss = function(frameOptionsConfig) {
  if (!frameOptionsConfig.enabledFrameOption) {
    return {};
  }
  let bgColor;

  let translateX = computeTranslate(
    'translateX',
    frameOptionsConfig.offsetLeft,
  );
  let translateY = computeTranslate('translateY', frameOptionsConfig.offsetTop);

  let boxShadow;
  let zIndex = '-1';
  let borderStyle;
  let borderWidth;
  let borderColor;
  if (frameOptionsConfig.type === 'border') {
    bgColor = 'transparent';
    borderStyle = ` solid`;
    borderWidth = '';
    if (
      isNotEmptyButCanBeZero(frameOptionsConfig.thickness.value) &&
      isNotEmptyButCanBeZero(frameOptionsConfig.thickness.unit)
    ) {
      borderWidth = `${frameOptionsConfig.thickness.value}${
        frameOptionsConfig.thickness.unit
      }`;
    }

    borderColor = frameOptionsConfig.color;
  } else {
    bgColor = frameOptionsConfig.color;
  }
  if (frameOptionsConfig.showFrameShadow) {
    boxShadow =
      '0 2px 4px -1px rgba(0,0,0,.2), 0 4px 5px 0 rgba(0,0,0,.14), 0 1px 10px 0 rgba(0,0,0,.12)';
  }
  if (frameOptionsConfig.showFrameOverImage) {
    zIndex = '1';
  }

  let style = {};

  if (isNotEmptyButCanBeZero(bgColor)) {
    style.backgroundColor = bgColor;
  }

  if (isNotEmptyButCanBeZero(borderStyle)) {
    style.borderStyle = borderStyle;
  }

  if (isNotEmptyButCanBeZero(borderWidth)) {
    style.borderWidth = borderWidth;
  }
  if (isNotEmptyButCanBeZero(borderColor)) {
    style.borderColor = borderColor;
  }

  if (
    isNotEmptyButCanBeZero(frameOptionsConfig.width.value) &&
    isNotEmptyButCanBeZero(frameOptionsConfig.width.unit)
  ) {
    style.width = `${frameOptionsConfig.width.value}${
      frameOptionsConfig.width.unit
    }`;
  }
  if (
    isNotEmptyButCanBeZero(frameOptionsConfig.height.value) &&
    isNotEmptyButCanBeZero(frameOptionsConfig.height.unit)
  ) {
    style.height = `${frameOptionsConfig.height.value}${
      frameOptionsConfig.height.unit
    }`;
  }

  if (
    isNotEmptyButCanBeZero(translateX) ||
    isNotEmptyButCanBeZero(translateY)
  ) {
    style.transform = `${translateX} ${translateY}`;
  }

  if (isNotEmptyButCanBeZero(boxShadow)) {
    style.boxShadow = boxShadow;
  }

  if (isNotEmptyButCanBeZero(zIndex)) {
    style.zIndex = zIndex;
  }

  return style;
};


export default {
  name: 'frameOptions',
  default: defaultValue,
  parser(value) {
    let frameOptions = _.merge({}, defaultValue, value);
    let style = getFrameOptionsCss(frameOptions);
    return style;
  },
  typeOptions,
  procentUnits,
  offsetUnitOptions,
  widthUnitOptions,
  heightUnitOptions,
  thicknessUnitOptions,
  dimensionsUnits,
  offsetUnits,
};
