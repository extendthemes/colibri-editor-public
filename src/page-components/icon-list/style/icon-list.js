import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';

let horizontalAlignCustomValue = 'left';
let horizontalAlignDefaultValue = horizontalAlignCustomValue
  ? horizontalAlignCustomValue
  : horizontalAlignConfig.defaultValue;

let defaultValue = {
  icon: {
    width: {
      value: '10',
      unit: 'px',
    },
    fill: '',
  },
  li: {
    width: {
      value: 0,
      unit: '%',
    },
  },
  text: {
    padding: {
      bottom: {
        value: '',
        unit: 'px',
      },
    },
  },
  enabledDivider: false,
  horizontalAlign: horizontalAlignDefaultValue,
};

let alignOptions = [
  { label: 'Left', value: 'justify-content-start' },
  { label: 'Center', value: 'justify-content-center' },
  { label: 'Right', value: 'justify-content-end' },
];

let translateUnits = [{ label: 'PX', value: 'px' }, { label: '%', value: '%' }];
let dimensionsUnits = [{ label: 'PX', value: 'px' }];
let procentUnits = [{ label: '%', value: '%' }];

let typeOptions = [
  { label: 'Border', value: 'border' },
  { label: 'Background', value: 'background' },
];

let offsetSizeOptions = {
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

export default {
  name: 'iconList',
  defaultValue,
  translateUnits,
  dimensionsUnits,
  typeOptions,
  offsetSizeOptions,
  alignOptions,
  procentUnits,
};
