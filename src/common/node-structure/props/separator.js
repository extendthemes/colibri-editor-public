let defaultValue = {
  enabled: false,
  color: 'white',
  position: 'top',
  height: {
    value: 100,
    unit: 'px',
  },
  negative: true,
  overlap: true,
  type: 'triangle-asymmetrical',
};

const elementorSeparators = {
  tilt: {
    hasNegative: false,
    label: 'Tilt',
  },
  'tilt-flipped': {
    hasNegative: false,
    label: 'Tilt Flipped',
  },
  triangle: {
    hasNegative: true,
    label: 'Triangle',
  },
  'triangle-asymmetrical': {
    hasNegative: true,
    label: 'Triangle Asymmetrical',
  },
  'opacity-fan': {
    hasNegative: false,
    label: 'Opacity Fan',
  },
  'opacity-tilt': {
    hasNegative: false,
    label: 'Opacity Tilt ',
  },
  mountains: {
    hasNegative: false,
    label: 'Mountains',
  },
  pyramids: {
    hasNegative: true,
    label: 'Pyramids',
  },
  waves: {
    hasNegative: true,
    label: 'Waves',
  },
  'wave-brush': {
    hasNegative: false,
    label: 'Wave Brush',
  },
  'waves-pattern': {
    hasNegative: false,
    label: 'Waves Pattern',
  },
  clouds: {
    hasNegative: true,
    label: 'Clouds',
  },
  curve: {
    hasNegative: true,
    label: 'Curve',
  },
  'curve-asymmetrical': {
    hasNegative: true,
    label: 'Curve Asymmetrical',
  },
  drops: {
    hasNegative: true,
    label: 'Drops',
  },
  arrow: {
    hasNegative: true,
    label: 'Arrow',
  },
  book: {
    hasNegative: true,
    label: 'Book',
  },
  split: {
    hasNegative: true,
    label: 'Split',
  },
  zigzag: {
    hasNegative: false,
    label: 'Zigzag',
  },
};

_.each(elementorSeparators, (value, key) => {
  if (!value.offset) {
    value.offset = '0px';
  }

  value.defaultSize = 100;
});

const colibriSeparators = {
  'brush strokes': {
    hasNegative: false,
    label: 'Brush Strokes',
    defaultSize: 121,
  },
  'corner left': {
    hasNegative: false,
    label: 'Corner left',
    defaultSize: 300,
    offset: '-1px',
  },
  'corner right': {
    hasNegative: false,
    label: 'Corner right',
    defaultSize: 300,
    offset: '-1px',
  },
  'cute waves': {
    hasNegative: false,
    label: 'Cute waves',
    defaultSize: 20,
  },
  laced: {
    hasNegative: false,
    label: 'Laced',
    defaultSize: 16,
  },
  round: {
    hasNegative: false,
    label: 'Round',
    defaultSize: 24,
  },
  'small waves': {
    hasNegative: false,
    offset: '-1px',
    label: 'Small Waves',
    defaultSize: 10,
  },
  techno: {
    hasNegative: false,
    label: 'Techno',
    defaultSize: 110,
  },
  'torn paper': {
    hasNegative: false,
    label: 'Torn Paper',
    defaultSize: 70,
  },
  vintage: {
    hasNegative: false,
    label: 'Vintage',
    defaultSize: 150,
  },
  watercolor: {
    hasNegative: false,
    label: 'Water Color',
    defaultSize: 121,
  },
  'zig-zag1': {
    hasNegative: false,
    label: 'Zig Zag 2',
    defaultSize: 14,
  },
};

const typeSettings = {
  ...colibriSeparators,
  ...elementorSeparators,
};

let heightUnitsOptions = [
  { label: 'PX', value: 'px' },
  { label: '%', value: '%' },
];

let heightUnitsSettings = {
  px: {
    min: 0,
    max: 300,
    step: 1,
  },
  '%': {
    min: 0,
    max: 100,
    step: 1,
  },
};

let createTypeOptions = function(typeSettings) {
  let options = [];
  for (let key in typeSettings) {
    options.push({
      value: key,
      label: typeSettings[key].label,
    });
  }
  return options;
};

const typeOptions = createTypeOptions(typeSettings);

const separator = {
  name: 'separator',
  typeSettings,
  typeOptions,
  heightUnitsOptions,
  heightUnitsSettings,
  default: defaultValue,
};

export default separator;
