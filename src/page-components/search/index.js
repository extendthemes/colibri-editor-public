let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let layoutOptions = [
  { label: 'Input and button', value: 'inputAndButton' },
  { label: 'Input only', value: 'inputOnly' },
  { label: 'Button with lightbox', value: 'iconWithLightbox' },
];

let buttonTypeOptions = [
  { label: 'Icon', value: 'icon' },
  { label: 'Text', value: 'text' },
];

let iconSizeOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let buttonWidthOptions = {
  min: 0,
  max: 200,
  step: 1,
};

const statesValues = {
  NORMAL: '',
  HOVER: 'hover',
  FOCUS: 'focus',
};

let stateInputStyleOptions = [
  { label: 'Normal', value: statesValues.NORMAL },
  { label: 'Focus', value: statesValues.FOCUS },
];
let stateButtonStyleOptions = [
  { label: 'Normal', value: statesValues.NORMAL },
  { label: 'Hover', value: statesValues.HOVER },
];

const LIGHTBOX_BUTTON_HEIGHT_UNITS = [{ label: 'PX', value: 'px' }];
const LIGHTBOX_BUTTON_HEIGHT_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
let lightboxButtonHeight = {
  UNITS: LIGHTBOX_BUTTON_HEIGHT_UNITS,
  UNITS_SETTINGS: LIGHTBOX_BUTTON_HEIGHT_UNITS_SETTINGS,
};

export default {
  dimensionsUnits,
  layoutOptions,
  buttonTypeOptions,
  iconSizeOptions,
  buttonWidthOptions,
  stateButtonStyleOptions,
  lightboxButtonHeight,
  stateInputStyleOptions,
  statesValues,
};
