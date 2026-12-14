import minHeightStyle from '@/common/node-structure/styles/min-height';

const HeightTypes = {
  FIT_TO_CONTENT: 'fit-to-content',
  FULL_SCREEN: 'full-screen',
  MIN_HEIGHT: 'min-height',
};

let HeightTypesOptions = [
  { value: HeightTypes.FIT_TO_CONTENT, label: 'Auto' },
  { value: HeightTypes.FULL_SCREEN, label: 'Full screen' },
  { value: HeightTypes.MIN_HEIGHT, label: 'Min height' },
];

let defaultValue = {
  type: HeightTypes.FIT_TO_CONTENT,
  'min-height': {
    value: '',
    unit: 'px',
  },
};
let propsDefaultValue = {
  type: HeightTypes.FIT_TO_CONTENT,
};

let styleDefaultValue = minHeightStyle.default;
let minHeightUnits = minHeightStyle.minHeightUnits;
let minHeightUnitsOptions = minHeightStyle.minHeightUnitsOptions;

const computeHeightStyle = function(type) {
  let style = {};

  switch (type) {
    case HeightTypes.FIT_TO_CONTENT:
      style['height'] = 'auto';
      style['min-height'] = 'unset';
      break;
  }
  return style;
};

const height = {
  HeightTypes,
  Ui: {
    HeightTypesOptions,
  },
};
export { HeightTypes, height };

export default {
  name: 'customHeight',
  parser: (value, { node, htmlSupport = true, styledComponent } = {}) => {
    let style;
    switch (value.type) {
      case HeightTypes.MIN_HEIGHT:
        style = minHeightStyle.parser(value[HeightTypes.MIN_HEIGHT]);
        break;
      case HeightTypes.FULL_SCREEN:
        style = minHeightStyle.parser({
          value: 100,
          unit: 'vh',
        });
        break;
      case HeightTypes.FIT_TO_CONTENT:
        style = computeHeightStyle(value.type);
        break;
    }

    return style;
  },
  propsDefaultValue,
  styleDefaultValue,
  defaultValue,
  heightOptions: HeightTypesOptions,
  HeightTypes,
  minHeightUnits,
  minHeightUnitsOptions,
  computeHeightStyle,
};
