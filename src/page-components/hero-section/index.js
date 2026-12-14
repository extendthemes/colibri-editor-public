import LayoutTypeSvg from '@/page-components/hero-section/data/layout-type-svg';
import { withProMoreOptions } from '@/common/utils/index';

const HERO_LAYOUT_VALUES = {
  TEXT_ONLY: 'textOnly',
  TEXT_WITH_MEDIA_ON_RIGHT: 'textWithMediaOnRight',
  TEXT_WITH_MEDIA_ON_LEFT: 'textWithMediaOnLeft',
  TEXT_WITH_MEDIA_ABOVE: 'textWithMediaAbove',
  TEXT_WITH_MEDIA_BELOW: 'textWithMediaBelow',
  CUSTOM: 'custom',
};

const VISIBLE_EVERYWHERE = {
  desktop: true,
  tablet: true,
  mobile: true,
};
const VISIBLE_ON_DESKTOP = {
  desktop: true,
  tablet: false,
  mobile: false,
};
let HERO_LAYOUT_OPTIONS = [
  {
    label: 'Text only',
    value: HERO_LAYOUT_VALUES.TEXT_ONLY,
    icon: LayoutTypeSvg.MEDIA_TEXT,
    visibilityByMedia: VISIBLE_EVERYWHERE,
  },
  {
    label: 'Media right',
    value: HERO_LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_RIGHT,
    icon: LayoutTypeSvg.MEDIA_RIGHT,
    visibilityByMedia: VISIBLE_ON_DESKTOP,
  },
  {
    label: 'Media left',
    value: HERO_LAYOUT_VALUES.TEXT_WITH_MEDIA_ON_LEFT,
    icon: LayoutTypeSvg.MEDIA_LEFT,
    visibilityByMedia: VISIBLE_ON_DESKTOP,
  },

  {
    label: 'Custom',
    value: HERO_LAYOUT_VALUES.CUSTOM,
    icon: LayoutTypeSvg.MEDIA_CUSTOM,
    visibilityByMedia: VISIBLE_EVERYWHERE,
  },
];

HERO_LAYOUT_OPTIONS = withProMoreOptions(HERO_LAYOUT_OPTIONS);

const MEDIA_TYPE_VALUES = {
  IMAGE: 'hop-image',
  VIDEO: 'hop-video',
  IMAGE_SET: 'hop-multiple-image',
  CUSTOM: 'custom',
};

let MEDIA_TYPE_OPTIONS = [
  { label: 'image', value: MEDIA_TYPE_VALUES.IMAGE },
  { label: 'custom', value: MEDIA_TYPE_VALUES.CUSTOM },
];
MEDIA_TYPE_OPTIONS = withProMoreOptions(MEDIA_TYPE_OPTIONS);

const PROPS = {
  heroSection: {
    layout: {
      OPTIONS: HERO_LAYOUT_OPTIONS,
      VALUES: HERO_LAYOUT_VALUES,
    },
    mediaType: {
      OPTIONS: MEDIA_TYPE_OPTIONS,
      VALUES: MEDIA_TYPE_VALUES,
    },
  },
};

const COLUMN_TYPE_VALUES = {
  TEXT: 'text',
  MEDIA: 'media',
};

const COLUMN_PROPS = {
  internal: {
    heroSection: {
      type: {
        VALUES: COLUMN_TYPE_VALUES,
      },
    },
  },
};

let properties = {
  PROPS,
  COLUMN_PROPS,
};

export { properties };
export default { properties };
