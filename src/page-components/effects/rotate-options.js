import _ from '@/common/utils/lodash';
import { isNotEmptyButCanBeZero } from '@/common/utils/index';

let defaultValue = {
  enabledRotateOption: false,
  x: {
    value: '0',
    unit: 'deg',
  },
  y: {
    value: '0',
    unit: 'deg',
  },
  z: {
    value: '0',
    unit: 'deg',
  },
  perspective: {
    value: '0',
    unit: 'px',
  },
};

let rotateXUnitOptions = {
  deg: {
    min: 0,
    max: 360,
    step: 1,
  },
};
let rotateYUnitOptions = {
  deg: {
    min: 0,
    max: 360,
    step: 1,
  },
};
let rotateZUnitOptions = {
  deg: {
    min: 0,
    max: 360,
    step: 1,
  },
};
let perspectiveUnitOptions = {
  px: {
    min: 0,
    max: 1000,
    step: 1,
  },
};

let dimensionsUnits = [{ label: 'PX', value: 'px' }];
let degreeUnits = [{ label: 'deg', value: 'deg' }];

function computeRotate(propertyName, data) {
  let style = '';
  if (isNotEmptyButCanBeZero(data.value) && isNotEmptyButCanBeZero(data.unit)) {
    style = `${propertyName}(${data.value}${data.unit})`;
  }

  return style;
}

const getRotateOptionsCss = function(rotateOptionsConfig) {
  let style = {};
  if (!rotateOptionsConfig.enabledRotateOption) {
    return {};
  }
  let rotateX = computeRotate('rotateX', rotateOptionsConfig.x);
  let rotateY = computeRotate('rotateY', rotateOptionsConfig.y);
  let rotateZ = computeRotate('rotateZ', rotateOptionsConfig.z);

  if (
    isNotEmptyButCanBeZero(rotateX) ||
    isNotEmptyButCanBeZero(rotateY) ||
    isNotEmptyButCanBeZero(rotateZ)
  ) {
    style.transform = `${rotateX} ${rotateY} ${rotateZ}`;
  }

  return style;
};

const valuePerspective = function(perspective) {
  if (perspective.value == 0) {
    return { perspective: 'none' };
  }
  let style = {};
  if (
    isNotEmptyButCanBeZero(perspective.value) &&
    isNotEmptyButCanBeZero(perspective.unit)
  ) {
    style.perspective = `${perspective.value}${perspective.unit}`;
  }

  return style;
};
export default {
  name: 'rotateOptions',
  default: defaultValue,
  parser(value) {
    let rotateOptions = _.merge({}, defaultValue, value);
    let style = getRotateOptionsCss(rotateOptions);
    return style;
  },
  valuePerspective,
  rotateXUnitOptions,
  rotateYUnitOptions,
  rotateZUnitOptions,
  perspectiveUnitOptions,
  dimensionsUnits,
  degreeUnits,
};
