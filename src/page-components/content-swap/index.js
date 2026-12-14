import _ from '@/common/utils/lodash';

let dimensionsUnits = [{ label: 'PX', value: 'px' }];

let procentUnits = [{ label: '%', value: '%' }];

let offsetHeigthOptions = {
  min: 100,
  max: 1000,
  step: 1,
};

let offsetProcentOptions = {
  min: 0,
  max: 100,
  step: 1,
};

let stateTypeValues = {
  NORMAL: 'normal',
  HOVER: 'hover',
};

let stateTypeOptions = [
  { label: 'Normal', value: stateTypeValues.NORMAL },
  { label: 'Hover', value: stateTypeValues.HOVER },
];

let hoverStateDimensionOptions = [
  { label: 'Same as normal', value: 'normal' },
  { label: 'Vertical partial', value: 'vertical' },
  { label: 'Horiziontal partial', value: 'horizontal' },
];

let effectTypeOptions = [
  { label: 'Flip', value: 'flip' },
  { label: 'Fade out', value: 'fadeOut' },
  { label: 'Fade in', value: 'fadeIn' },
  { label: 'Slide in', value: 'slideIn' },
  { label: 'Slide out', value: 'slideOut' },
  { label: 'Zoom in ', value: 'zoomIn' },
  { label: 'Zoom out', value: 'zoomOut' },
];

let effectDirectionOptions = [
  { label: 'Up', value: 'up' },
  { label: 'Down', value: 'down' },
  { label: 'Left', value: 'left' },
  { label: 'Right', value: 'right' },
];

let positionOption = [
  { label: 'Top Left', value: 'topLeft' },
  { label: 'Top Center', value: 'topCenter' },
  { label: 'Top Right', value: 'topRight' },
  { label: 'Center Left', value: 'centerLeft' },
  { label: 'Center Center', value: 'centerCenter' },
  { label: 'Center Right', value: 'centerRight' },
  { label: 'Bottom Left', value: 'bottomLeft' },
  { label: 'Bottom Center', value: 'bottomCenter' },
  { label: 'Bottom Right', value: 'bottomRight' },
];

const CUSTOM_ANIMATION_VALUES = {
  FLIP: 'hFlipIn',
};

const CUSTOM_ANIMATION_DIRECTION_VALUES = {
  FLIP: {
    X: 'BackX',
    Y: 'BackY',
  },
};

const CUSTOM_FLIP_ANIMATIONS_PER_TYPE = {
  X: `${CUSTOM_ANIMATION_VALUES.FLIP}${
    CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.X
  }`,
  Y: `${CUSTOM_ANIMATION_VALUES.FLIP}${
    CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.Y
  }`,
};

const CUSTOM_FLIP_ANIMATION_COMPANION_PER_TYPE = {
  [CUSTOM_FLIP_ANIMATIONS_PER_TYPE.X]: 'hFlipInFrontX',
  [CUSTOM_FLIP_ANIMATIONS_PER_TYPE.Y]: 'hFlipInFrontY',
};

const CUSTOM_FLIP_ANIMATIONS = [
  `${CUSTOM_ANIMATION_VALUES.FLIP}${CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.X}`,
  `${CUSTOM_ANIMATION_VALUES.FLIP}${CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.Y}`,
];
const CUSTOM_ANIMATIONS = [...CUSTOM_FLIP_ANIMATIONS];
const ANIMATION_VALUES = {
  BOUNCE: 'bounceIn',
  FLIP: CUSTOM_ANIMATION_VALUES.FLIP,
  FADE: 'fadeIn',
  ROTATE: 'rotateIn',
  SLIDE: 'slideIn',
  ZOOM: 'zoomIn',
};

let animationDirections = {
  [ANIMATION_VALUES.BOUNCE]: [
    {
      label: 'none',
      value: '',
      default: true,
    },
    {
      value: 'Down',
      label: 'down',
    },
    {
      value: 'Left',
      label: 'left',
    },
    {
      value: 'Right',
      label: 'right',
    },
    {
      value: 'Up',
      label: 'up',
    },
  ],
  [ANIMATION_VALUES.FLIP]: [
    {
      value: CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.X,
      label: 'X',
      default: true,
    },
    {
      value: CUSTOM_ANIMATION_DIRECTION_VALUES.FLIP.Y,
      label: 'Y',
    },
  ],
  [ANIMATION_VALUES.FADE]: [
    {
      value: '',
      label: 'none',
      default: true,
    },
    {
      value: 'Down',
      label: 'down',
    },
    {
      value: 'Left',
      label: 'left',
    },
    {
      value: 'Right',
      label: 'right',
    },
    {
      value: 'Up',
      label: 'up',
    },
  ],
  [ANIMATION_VALUES.ROTATE]: [
    {
      value: '',
      label: 'none',
      default: true,
    },
    {
      value: 'DownLeft',
      label: 'down left',
    },
    {
      value: 'DownRight',
      label: 'down right',
    },
    {
      value: 'UpRight',
      label: 'up right',
    },
    {
      value: 'UpLeft',
      label: 'up left',
    },
  ],
  [ANIMATION_VALUES.SLIDE]: [
    {
      value: 'Down',
      label: 'down',
      default: true,
    },
    {
      value: 'Left',
      label: 'left',
    },
    {
      value: 'Right',
      label: 'right',
    },
    {
      value: 'Up',
      label: 'up',
    },
  ],
  [ANIMATION_VALUES.ZOOM]: [
    {
      value: '',
      label: 'none',
      default: true,
    },
    {
      value: 'Down',
      label: 'down',
    },
    {
      value: 'Left',
      label: 'left',
    },
    {
      value: 'Right',
      label: 'right',
    },
    {
      value: 'Up',
      label: 'up',
    },
  ],
};
let animations = [
  {
    label: 'bounce',
    value: ANIMATION_VALUES.BOUNCE,
  },
  {
    label: 'flip',
    value: ANIMATION_VALUES.FLIP,
  },
  {
    label: 'fade',
    value: ANIMATION_VALUES.FADE,
  },
  {
    label: 'rotate',
    value: ANIMATION_VALUES.ROTATE,
  },
  {
    label: 'slide',
    value: ANIMATION_VALUES.SLIDE,
  },
  {
    label: 'zoom',
    value: ANIMATION_VALUES.ZOOM,
  },
];

function computeAnimationClass(effect) {
  let effectType = _.get(effect, 'type', '');
  let effectDirection = _.get(effect, 'direction', '');

  return `${effectType}${effectDirection}`;
}

const contentSwapClasses = {
  content: ['h-column__v-align', 'h-y-container'],
};
export {
  computeAnimationClass,
};

let innerPaddingOptions = {
  min: 0,
  max: 100,
  step: 1,
};

export default {
  dimensionsUnits,
  offsetHeigthOptions,
  stateTypeValues,
  stateTypeOptions,
  hoverStateDimensionOptions,
  procentUnits,
  offsetProcentOptions,
  effectTypeOptions,
  animations,
  animationDirections,
  positionOption,
  effectDirectionOptions,
  CUSTOM_ANIMATION_VALUES,
  CUSTOM_FLIP_ANIMATIONS,
  CUSTOM_FLIP_ANIMATIONS_PER_TYPE,
  CUSTOM_ANIMATIONS,
  CUSTOM_FLIP_ANIMATION_COMPANION_PER_TYPE,
  innerPaddingOptions,
};
