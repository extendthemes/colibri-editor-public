let typeButtonOptions = [
  { label: 'Next', value: 'next' },
  { label: 'Previous', value: 'prev' },
];
let stateOptions = [
  { label: 'Normal', value: '' },
  { label: 'Hover', value: 'hover' },
];

let borderThicknessOptions = {
  min: 0,
  max: 10,
  step: 1,
};

let borderRadiusOptions = {
  min: 0,
  max: 100,
  step: 1,
};
let dimensionsUnits = [{ label: 'PX', value: 'px' }];

export default {
  borderThicknessOptions,
  borderRadiusOptions,
  typeButtonOptions,
  stateOptions,
  dimensionsUnits,
};
