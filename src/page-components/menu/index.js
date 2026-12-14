import _ from '@/common/utils/lodash';
import { withProMoreOptions } from '@/common/utils/index';

const LAYOUT_OPTIONS_VALUES = {
  HORIZONTAL: 'horizontal',
  VERTICAL: 'vertical',
  ACCORDION: 'accordion',
};

const LAYOUT_OPTIONS = [
  { label: 'Horizontal', value: LAYOUT_OPTIONS_VALUES.HORIZONTAL },
  { label: 'Vertical', value: LAYOUT_OPTIONS_VALUES.VERTICAL },
  { label: 'Accordion', value: LAYOUT_OPTIONS_VALUES.ACCORDION },
];

const HORIZONTAL_ALIGN_OPTIONS_VALUES = {
  LEFT: 'flex-start',
  CENTER: 'center',
  RIGHT: 'flex-end',
};

const HORIZONTAL_ALIGN_OPTIONS = [
  {
    value: HORIZONTAL_ALIGN_OPTIONS_VALUES.LEFT,
    label: 'Left',
    iconPath: 'font-awesome/align-left',
  },
  {
    value: HORIZONTAL_ALIGN_OPTIONS_VALUES.CENTER,
    label: 'Center',
    iconPath: 'font-awesome/align-center',
  },
  {
    value: HORIZONTAL_ALIGN_OPTIONS_VALUES.RIGHT,
    label: 'Right',
    iconPath: 'font-awesome/align-right',
  },
];

const SHOW_OFFSCREEN_MENU_ON_VALUES = {
  MOBILE: 'has-offcanvas-mobile',
  MOBILE_TABLET: 'has-offcanvas-tablet',
  MOBILE_TABLET_DESKTOP: 'has-offcanvas-desktop',
  NONE: 'has-offcanvas-none',
};

const SHOW_OFFSCREEN_MENU_ON_OPTIONS = [
  { label: 'Mobile', value: SHOW_OFFSCREEN_MENU_ON_VALUES.MOBILE },
  {
    label: 'Mobile & tablet',
    value: SHOW_OFFSCREEN_MENU_ON_VALUES.MOBILE_TABLET,
  },
  {
    label: 'Mobile, tablet & desktop',
    value: SHOW_OFFSCREEN_MENU_ON_VALUES.MOBILE_TABLET_DESKTOP,
  },
  { label: 'None', value: SHOW_OFFSCREEN_MENU_ON_VALUES.NONE },
];
const HOVER_EFFECT_GROUPS = {
  NO_GROUP: 'noGroup',
  BORDER: 'border',
  BACKGROUND: 'background',
};
const HOVER_EFFECT_TYPE_VALUES = {
  NONE: 'none',
  BOTTOM_LINE: 'bordered-active-item bordered-active-item--bottom',
  TOP_LINE: 'bordered-active-item bordered-active-item--top',
  DOUBLE_LINE: 'bordered-active-item bordered-active-item--top-and-bottom',
  BACKGROUND: 'solid-active-item',
};

let HOVER_EFFECT_TYPE_OPTIONS = [
  { label: 'None', value: HOVER_EFFECT_TYPE_VALUES.NONE },
  { label: 'Bottom line', value: HOVER_EFFECT_TYPE_VALUES.BOTTOM_LINE },
];

HOVER_EFFECT_TYPE_OPTIONS = withProMoreOptions(HOVER_EFFECT_TYPE_OPTIONS);

const HOVER_EFFECT_BORDER_TRANSITION_VALUES = {
  FADE: '1',
  DROP_IN: 'effect-borders-in',
  DROP_OUT: 'effect-borders-out',
  GROW_FROM_LEFT: 'effect-borders-grow grow-from-left',
  GROW_FROM_RIGHT: 'effect-borders-grow grow-from-right',
  GROW_FROM_CENTER: 'effect-borders-grow grow-from-center',
  NONE: 'effect-none',
};
const HOVER_EFFECT_BORDER_TRANSITION_OPTIONS = [
  { label: 'drop in', value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.DROP_IN },
  { label: 'drop out', value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.DROP_OUT },
  {
    label: 'grow from left',
    value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.GROW_FROM_LEFT,
  },
  {
    label: 'grow from right',
    value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.GROW_FROM_RIGHT,
  },
  {
    label: 'grow from center',
    value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.GROW_FROM_CENTER,
  },
  { label: 'none', value: HOVER_EFFECT_BORDER_TRANSITION_VALUES.NONE },
];

const HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES = {
  FADE: '1',
  GROW_UP: 'solid-active-item effect-pull-up',
  GROW_DOWN: 'solid-active-item effect-pull-down',
  GROW_LEFT: 'effect-pull-left',
  GROW_RIGHT: 'effect-pull-right',
  SHUTTER_IN_HORIZONTAL: 'solid-active-item effect-pull-up-down',
  SHUTTER_OUT_HORIZONTAL: 'solid-active-item effect-pull-up-down-reverse',
  SHUTTER_IN_VERTICAL: 'solid-active-item effect-pull-left-right',
  SHUTTER_OUT_VERTICAL: 'solid-active-item effect-pull-left-right-reverse',
  NONE: 'solid-active-item effect-none',
};

const HOVER_EFFECT_BACKGROUND_TRANSITION_OPTIONS = [
  {
    label: 'grow up',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.GROW_UP,
  },
  {
    label: 'grow down',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.GROW_DOWN,
  },
  {
    label: 'grow left',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.GROW_LEFT,
  },
  {
    label: 'grow right',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.GROW_RIGHT,
  },
  {
    label: 'shutter in horizontal',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.SHUTTER_IN_HORIZONTAL,
  },
  {
    label: 'shutter out horizontal',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.SHUTTER_OUT_HORIZONTAL,
  },
  {
    label: 'shutter in vertical',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.SHUTTER_IN_VERTICAL,
  },
  {
    label: 'shutter out vertical',
    value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.SHUTTER_OUT_VERTICAL,
  },
  { label: 'none', value: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.NONE },
];
const TRANSITION_BY_GROUP = {
  [HOVER_EFFECT_GROUPS.BORDER]: [
    HOVER_EFFECT_TYPE_VALUES.BOTTOM_LINE,
    HOVER_EFFECT_TYPE_VALUES.TOP_LINE,
    HOVER_EFFECT_TYPE_VALUES.DOUBLE_LINE,
  ],
  [HOVER_EFFECT_GROUPS.BACKGROUND]: [HOVER_EFFECT_TYPE_VALUES.BACKGROUND],
  [HOVER_EFFECT_GROUPS.NO_GROUP]: [HOVER_EFFECT_TYPE_VALUES.NONE],
};

const HOVER_EFFECT_BORDER_HEIGHT_UNITS = [{ label: 'PX', value: 'px' }];

const HOVER_EFFECT_BORDER_HEIGHT_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 10,
    step: 1,
  },
};
const HOVER_EFFECT_BACKGROUND_RADIUS_UNITS = [{ label: '%', value: '%' }];

const HOVER_EFFECT_BACKGROUND_RADIUS_UNITS_SETTINGS = {
  '%': {
    min: 0,
    max: 50,
    step: 1,
  },
};
const ITEM_MARGIN_UNITS = [{ label: 'px', value: 'px' }];
const ITEM_MARGIN_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
const ITEM_HORIZONTAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const ITEM_HORIZONTAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
const ITEM_VERTICAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const ITEM_VERTICAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
const SUBMENU_ITEM_HORIZONTAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const SUBMENU_ITEM_HORIZONTAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};

const SUBMENU_ITEM_VERTICAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const SUBMENU_ITEM_VERTICAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};

const STATES = {
  NORMAL: '',
  HOVER: 'hover',
  ACTIVE: 'menuButtonActive',
};

const SUBMENU_ITEM_BORDER_VALUES = {
  NONE: '',
  SOLID: 'solid',
  DOUBLE: 'double',
  DOTTED: 'dotted',
  DASHED: 'dashed',
  GROVE: 'groove',
};

const SUBMENU_ITEM_BORDER_OPTIONS = [
  { label: 'none', value: SUBMENU_ITEM_BORDER_VALUES.NONE },
  { label: 'solid', value: SUBMENU_ITEM_BORDER_VALUES.SOLID },
  { label: 'double', value: SUBMENU_ITEM_BORDER_VALUES.DOUBLE },
  { label: 'dotted', value: SUBMENU_ITEM_BORDER_VALUES.DOTTED },
  { label: 'dashed', value: SUBMENU_ITEM_BORDER_VALUES.DASHED },
  { label: 'groove', value: SUBMENU_ITEM_BORDER_VALUES.GROVE },
];

const SUBMENU_ITEM_BORDER_WIDTH_UNITS = [{ label: 'px', value: 'px' }];
const SUBMENU_ITEM_BORDER_WIDTH_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 10,
    step: 1,
  },
};

const FIRST_SUBMENU_DISTANCE_UNITS = [{ label: 'px', value: 'px' }];
const FIRST_SUBMENU_DISTANCE_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 50,
    step: 1,
  },
};
const MAIN_MENU_ICON_HORIZONTAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const MAIN_MENU_ICON_HORIZONTAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
const SUB_MENU_ICON_HORIZONTAL_PADDING_UNITS = [{ label: 'px', value: 'px' }];
const SUB_MENU_ICON_HORIZONTAL_PADDING_UNITS_SETTINGS = {
  px: {
    min: 0,
    max: 100,
    step: 1,
  },
};
let PROPERTIES = {
  STYLE: {
    horizontalAlign: {
      OPTIONS: HORIZONTAL_ALIGN_OPTIONS,
      VALUES: HORIZONTAL_ALIGN_OPTIONS_VALUES,
    },
    descendants: {
      item: {
        horizontalMargin: {
          units: ITEM_MARGIN_UNITS,
          unitsSettings: ITEM_MARGIN_UNITS_SETTINGS,
        },
        horizontalPadding: {
          units: ITEM_HORIZONTAL_PADDING_UNITS,
          unitsSettings: ITEM_HORIZONTAL_PADDING_UNITS_SETTINGS,
        },
        verticalPadding: {
          units: ITEM_VERTICAL_PADDING_UNITS,
          unitsSettings: ITEM_VERTICAL_PADDING_UNITS_SETTINGS,
        },
      },
      'submenu-item': {
        horizontalPadding: {
          units: SUBMENU_ITEM_HORIZONTAL_PADDING_UNITS,
          unitsSettings: SUBMENU_ITEM_HORIZONTAL_PADDING_UNITS_SETTINGS,
        },
        verticalPadding: {
          units: SUBMENU_ITEM_VERTICAL_PADDING_UNITS,
          unitsSettings: SUBMENU_ITEM_VERTICAL_PADDING_UNITS_SETTINGS,
        },
        border: {
          type: {
            VALUES: SUBMENU_ITEM_BORDER_VALUES,
            OPTIONS: SUBMENU_ITEM_BORDER_OPTIONS,
          },
          width: {
            units: SUBMENU_ITEM_BORDER_WIDTH_UNITS,
            unitsSettings: SUBMENU_ITEM_BORDER_WIDTH_UNITS_SETTINGS,
          },
        },
      },
      hoverEffectBorder: {
        height: {
          units: HOVER_EFFECT_BORDER_HEIGHT_UNITS,
          unitsSettings: HOVER_EFFECT_BORDER_HEIGHT_UNITS_SETTINGS,
        },
      },
      hoverEffectBackground: {
        borderRadius: {
          units: HOVER_EFFECT_BACKGROUND_RADIUS_UNITS,
          unitsSettings: HOVER_EFFECT_BACKGROUND_RADIUS_UNITS_SETTINGS,
        },
      },
      firstSubmenuBefore: {
        height: {
          units: FIRST_SUBMENU_DISTANCE_UNITS,
          unitsSettings: FIRST_SUBMENU_DISTANCE_UNITS_SETTINGS,
        },
      },
      mainMenuIcon: {
        horizontalPadding: {
          units: MAIN_MENU_ICON_HORIZONTAL_PADDING_UNITS,
          unitsSettings: MAIN_MENU_ICON_HORIZONTAL_PADDING_UNITS_SETTINGS,
        },
      },
      subMenuIcon: {
        horizontalPadding: {
          units: SUB_MENU_ICON_HORIZONTAL_PADDING_UNITS,
          unitsSettings: SUB_MENU_ICON_HORIZONTAL_PADDING_UNITS_SETTINGS,
        },
      },
    },
  },
  PROPS: {
    layout: {
      OPTIONS: LAYOUT_OPTIONS,
      VALUES: LAYOUT_OPTIONS_VALUES,
    },
    showOffscreenMenuOn: {
      VALUES: SHOW_OFFSCREEN_MENU_ON_VALUES,
      OPTIONS: SHOW_OFFSCREEN_MENU_ON_OPTIONS,
    },
    hoverEffect: {
      group: {
        TRANSITION_BY_GROUP,
        border: {
          transition: {
            VALUES: HOVER_EFFECT_BORDER_TRANSITION_VALUES,
            OPTIONS: HOVER_EFFECT_BORDER_TRANSITION_OPTIONS,
          },
        },
        background: {
          transition: {
            VALUES: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES,
            OPTIONS: HOVER_EFFECT_BACKGROUND_TRANSITION_OPTIONS,
          },
        },
      },
      activeGroup: {
        VALUES: HOVER_EFFECT_GROUPS,
      },
      type: {
        VALUES: HOVER_EFFECT_TYPE_VALUES,
        OPTIONS: HOVER_EFFECT_TYPE_OPTIONS,
      },
    },
  },
};

const MENU_COMPONENT_NAMES = {
  HORIZONTAL: 'hop-horizontal-menu',
  VERTICAL: 'hop-vertical-menu',
  ACCORDION: 'hop-accordion-menu',
};

const isMenu = componentName => {
  switch (componentName) {
    case MENU_COMPONENT_NAMES.HORIZONTAL:
    case MENU_COMPONENT_NAMES.VERTICAL:
    case MENU_COMPONENT_NAMES.ACCORDION:
      return true;
    default:
      return false;
  }
};

const isMenuNotMobile = model => {
  const modelFromMenu = isMenu(_.get(model, 'name'));
  const hasChildren = _.get(model, 'children.length', 0) > 0;
  return modelFromMenu && hasChildren;
};
const isHorizontalMenu = componentName => {
  return componentName === MENU_COMPONENT_NAMES.HORIZONTAL;
};

export {
  PROPERTIES,
  STATES,
  MENU_COMPONENT_NAMES,
  isMenu,
  isHorizontalMenu,
  isMenuNotMobile,
};
export default {
  PROPERTIES,
  STATES,
  MENU_COMPONENT_NAMES,
  isMenu,
  isHorizontalMenu,
  isMenuNotMobile,
};
