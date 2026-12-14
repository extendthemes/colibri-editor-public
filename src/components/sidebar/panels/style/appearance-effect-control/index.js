import _ from '@/common/utils/lodash';
import { ELEMENTS } from '@/page-components/components-list';
const FADE_IN_VALUES = {
  FADE_IN: 'fadeIn',
  FADE_IN_UP: 'fadeInUp',
  FADE_IN_DOWN: 'fadeInDown',
  FADE_IN_LEFT: 'fadeInLeft',
  FADE_IN_RIGHT: 'fadeInRight',
};
const ZOOM_IN_VALUES = {
  ZOOM_IN: 'zoomIn',
  ZOOM_IN_UP: 'zoomInUp',
  ZOOM_IN_DOWN: 'zoomInDown',
  ZOOM_IN_LEFT: 'zoomInLeft',
  ZOOM_IN_RIGHT: 'zoomInRight',
};
const BOUNCE_IN_VALUES = {
  BOUNCE_IN: 'bounceIn',
  BOUNCE_IN_UP: 'bounceInUp',
  BOUNCE_IN_DOWN: 'bounceInDown',
  BOUNCE_IN_LEFT: 'bounceInLeft',
  BOUNCE_IN_RIGHT: 'bounceInRight',
};
const SLIDE_IN_VALUES = {
  SLIDE_IN_UP: 'slideInUp',
  SLIDE_IN_DOWN: 'slideInDown',
  SLIDE_IN_LEFT: 'slideInLeft',
  SLIDE_IN_RIGHT: 'slideInRight',
};
const ROTATE_IN_VALUES = {
  ROTATE_IN: 'rotateIn',
  ROTATE_IN_DOWN_LEFT: 'rotateInDownLeft',
  ROTATE_IN_DOWN_RIGHT: 'rotateInDownRight',
  ROTATE_IN_UP_LEFT: 'rotateInUpLeft',
  ROTATE_IN_UP_RIGHT: 'rotateInUpRight',
};

const ATTENTION_SEEKERS_VALUES = {
  BOUNCE: 'bounce',
  FLASH: 'flash',
  PULSE: 'pulse',
  RUBBER_BAND: 'rubberBand',
  SHAKE: 'shake',
  HEAD_SHAKE: 'headShake',
  SWING: 'swing',
  TADA: 'tada',
  WOBBLE: 'wobble',
  JELLO: 'jello',
  HEART_BEAT: 'heartBeat',
};
const LIGHT_SPEED_IN_VALUES = {
  LIGHT_SPEED_IN: 'lightSpeedIn',
};

const SPECIALS_VALUES = {
  ROLL_IN: 'rollIn',
  JACK_IN_THE_BOX: 'jackInTheBox',
};

const FLIP_IN_VALUES = {
  FLIP_IN_X: 'flipInX',
  FLIP_IN_Y: 'flipInY',
};
const EFFECT_TYPE_VALUES = {
  NONE: 'none',
  ...FADE_IN_VALUES,
  ...ZOOM_IN_VALUES,
  ...BOUNCE_IN_VALUES,
  ...SLIDE_IN_VALUES,
  ...ROTATE_IN_VALUES,
  ...LIGHT_SPEED_IN_VALUES,
  ...SPECIALS_VALUES,
  ...ATTENTION_SEEKERS_VALUES,
  ...FLIP_IN_VALUES,
};
const ANIMATIONS_CLASSES = Object.values(EFFECT_TYPE_VALUES);

const EFFECT_TYPE_OPTIONS = [
  { label: 'None', value: EFFECT_TYPE_VALUES.NONE, isSingle: true },
  {
    label: 'Fading',
    items: [
      { label: 'Fade In', value: FADE_IN_VALUES.FADE_IN },
      { label: 'Fade In Up', value: FADE_IN_VALUES.FADE_IN_UP },
      { label: 'Fade In Down', value: FADE_IN_VALUES.FADE_IN_DOWN },
      { label: 'Fade In Left', value: FADE_IN_VALUES.FADE_IN_LEFT },
      { label: 'Fade In Right', value: FADE_IN_VALUES.FADE_IN_RIGHT },
    ],
  },
  {
    label: 'Zooming',
    items: [
      { label: 'Zoom In', value: ZOOM_IN_VALUES.ZOOM_IN },
      { label: 'Zoom In Up', value: ZOOM_IN_VALUES.ZOOM_IN_UP },
      { label: 'Zoom In Down', value: ZOOM_IN_VALUES.ZOOM_IN_DOWN },
      { label: 'Zoom In Left', value: ZOOM_IN_VALUES.ZOOM_IN_LEFT },
      { label: 'Zoom In Right', value: ZOOM_IN_VALUES.ZOOM_IN_RIGHT },
    ],
  },
  {
    label: 'Bouncing',
    items: [
      { label: 'Bounce In', value: BOUNCE_IN_VALUES.BOUNCE_IN },
      { label: 'Bounce In Up', value: BOUNCE_IN_VALUES.BOUNCE_IN_UP },
      { label: 'Bounce In Down', value: BOUNCE_IN_VALUES.BOUNCE_IN_DOWN },
      { label: 'Bounce In Left', value: BOUNCE_IN_VALUES.BOUNCE_IN_LEFT },
      { label: 'Bounce In Right', value: BOUNCE_IN_VALUES.BOUNCE_IN_RIGHT },
    ],
  },
  {
    label: 'Sliding',
    items: [
      { label: 'Slide In Up', value: SLIDE_IN_VALUES.SLIDE_IN_UP },
      { label: 'Slide In Down', value: SLIDE_IN_VALUES.SLIDE_IN_DOWN },
      { label: 'Slide In Left', value: SLIDE_IN_VALUES.SLIDE_IN_LEFT },
      { label: 'Slide In Right', value: SLIDE_IN_VALUES.SLIDE_IN_RIGHT },
    ],
  },
  {
    label: 'Rotating',
    items: [
      { label: 'Rotate In', value: ROTATE_IN_VALUES.ROTATE_IN },
      {
        label: 'Rotate In Down Left',
        value: ROTATE_IN_VALUES.ROTATE_IN_DOWN_LEFT,
      },
      {
        label: 'Rotate In Down Right',
        value: ROTATE_IN_VALUES.ROTATE_IN_DOWN_RIGHT,
      },
      {
        label: 'Rotate In Up Left',
        value: ROTATE_IN_VALUES.ROTATE_IN_UP_LEFT,
      },
      {
        label: 'Rotate In Up Right',
        value: ROTATE_IN_VALUES.ROTATE_IN_UP_RIGHT,
      },
    ],
  },
  {
    label: 'Attention seekers',
    items: [
      { label: 'Bounce', value: ATTENTION_SEEKERS_VALUES.BOUNCE },
      { label: 'Flash', value: ATTENTION_SEEKERS_VALUES.FLASH },
      { label: 'Pulse', value: ATTENTION_SEEKERS_VALUES.PULSE },
      { label: 'Rubber band', value: ATTENTION_SEEKERS_VALUES.RUBBER_BAND },
      { label: 'Shake', value: ATTENTION_SEEKERS_VALUES.SHAKE },
      { label: 'Swing', value: ATTENTION_SEEKERS_VALUES.SWING },
      { label: 'Tada', value: ATTENTION_SEEKERS_VALUES.TADA },
      { label: 'Wobble', value: ATTENTION_SEEKERS_VALUES.WOBBLE },
      { label: 'Jello', value: ATTENTION_SEEKERS_VALUES.JELLO },
      { label: 'Heart Beat', value: ATTENTION_SEEKERS_VALUES.HEART_BEAT },
    ],
  },
  {
    label: 'Light Speed',
    items: [
      { label: 'Light Speed In', value: LIGHT_SPEED_IN_VALUES.LIGHT_SPEED_IN },
    ],
  },
  {
    label: 'Specials',
    items: [
      { label: 'Roll In', value: SPECIALS_VALUES.ROLL_IN },
      { label: 'Jack In The Box', value: SPECIALS_VALUES.JACK_IN_THE_BOX },
    ],
  },
  {
    label: 'Flippers',
    items: [
      { label: 'Flip In X', value: FLIP_IN_VALUES.FLIP_IN_X },
      { label: 'Flip In Y', value: FLIP_IN_VALUES.FLIP_IN_Y },
    ],
  },
];

const EFFECT_TYPE = {
  VALUES: EFFECT_TYPE_VALUES,
  OPTIONS: EFFECT_TYPE_OPTIONS,
  DEFAULT: EFFECT_TYPE_VALUES.NONE,
};

const PROPERTIES = {
  EFFECT_TYPE,
  ANIMATIONS_CLASSES,
};

const COMPONENTS_WITHOUT_APPEARANCE_EFFECT = [
  ELEMENTS.SPACER,
  ELEMENTS.NAVIGATION,
];

const getAppearanceEffectAttributes = effect => {
  if (!effect || effect === EFFECT_TYPE_VALUES.NONE) {
    return null;
  }
  return {
    'data-aos': effect,
  };
};
const setAppearanceEffectAttributes = ({ data, isPreview, vNode }) => {
  let storeOptions = {};
  let modelId = _.get(data['attrs'], 'v-previewId');
  if (modelId) {
    storeOptions.nodeId = modelId;
  }
  let appearanceEffect = vNode.getLocalProp(
    'appearanceEffect',
    null,
    storeOptions,
  );

  if (!isPreview) {
    let restartAppearanceEffect = vNode.getSessionProp(
      'restartAppearanceEffect',
      false,
      storeOptions,
    );
    if (restartAppearanceEffect) {
      data['class'].push('colibri-aos-hide-animation');
    }
  }

  let appearanceAttributes = getAppearanceEffectAttributes(appearanceEffect);
  if (appearanceAttributes) {
    data['attrs'] = _.merge({}, data['attrs'], appearanceAttributes);
  }
};
export default PROPERTIES;
export {
  PROPERTIES,
  COMPONENTS_WITHOUT_APPEARANCE_EFFECT,
  getAppearanceEffectAttributes,
  setAppearanceEffectAttributes,
};
