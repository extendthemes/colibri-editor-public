import width from '@/common/node-structure/styles/width';

let widthOptions = [
  { value: 'fitToContent', label: 'Fit to text' },
  { value: 'custom', label: 'Fixed Width' },
];

let propsDefaultValue = 'fitToContent';

let widthUnits = width.widthUnits;

let widthUnitsOptions = width.widthUnitsOptions;

let styleDefaultValue = width.default;

export default {
  propsDefaultValue,
  styleDefaultValue,
  widthOptions,
  widthUnits,
  widthUnitsOptions,
};
