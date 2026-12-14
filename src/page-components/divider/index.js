const typeControl = [
  { label: 'Line', value: 'line' },
  { label: 'Icon', value: 'icon' },
];

let alignOptions = [
  { label: 'Left', value: 'justify-content-start' },
  { label: 'Center', value: 'justify-content-center' },
  { label: 'Right', value: 'justify-content-end' },
];

let borderStyles = [
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Double', value: 'double' },
];

let translateUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let lineWidthOptions = {
  px: {
    min: 0,
    max: 500,
    step: 1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let doubleLineWidthOptins = {
  px: {
    min: 0,
    max: 500,
    step: 1,
  },
  '%': {
    min: 0,
    max: 50,
    step: 1,
  },
};

let lineThicknessOptions = {
  min: 1,
  max: 10,
  step: 1,
};

let lineSpaceOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let iconSizeOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let iconSpaceOptions = {
  min: 0,
  max: 50,
  step: 1,
};

export default {
  borderStyles,
  translateUnits,
  dimensionsUnits,
  alignOptions,
  typeControl,
  lineWidthOptions,
  doubleLineWidthOptins,
  lineThicknessOptions,
  lineSpaceOptions,
  iconSizeOptions,
  iconSpaceOptions,
};
