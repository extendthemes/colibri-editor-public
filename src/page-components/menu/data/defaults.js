import {defaultNodeStructure} from '@/common/node-structure/index';
import {HorizontalAlignValues} from '@/common/node-structure/props/horizontal-align';
import menuConfig from '../index';
import _ from '@/common/utils/lodash';

const STYLE_SETTINGS = menuConfig.PROPERTIES.STYLE;
const PROPS_SETTINGS = menuConfig.PROPERTIES.PROPS;

const SHOW_OFFSCREN_MENU_ON = PROPS_SETTINGS.showOffscreenMenuOn.VALUES;
const HORIZONTAL_ALIGN_OPTIONS_VALUES = STYLE_SETTINGS.horizontalAlign.VALUES;
const HOVER_EFFECT_TYPE_VALUES = PROPS_SETTINGS.hoverEffect.type.VALUES;
const HOVER_EFFECT_BORDER_TRANSITION_VALUES =
  PROPS_SETTINGS.hoverEffect.group.border.transition.VALUES;
const HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES =
  PROPS_SETTINGS.hoverEffect.group.background.transition.VALUES;
const HOVER_EFFECT_ACTIVE_GROUP_VALUES =
  PROPS_SETTINGS.hoverEffect.activeGroup.VALUES;

const ACCORDION_ITEM_BORDER = {
  bottom: {
    width: {
      unit: 'px',
      value: '1',
    },
    style: 'solid',
    color: '#808080',
  },
  top: {
    style: 'solid',
    color: '#808080',
  },
  left: {
    style: 'solid',
    color: '#808080',
  },
  right: {
    style: 'solid',
    color: '#808080',
  },
};
const DROPDOWN_ICON_STYLE = {
  mainMenuIcon: {
    padding: {
      left: {
        value: 5,
        unit: 'px',
      },
      right: {
        value: 5,
        unit: 'px',
      },
    },
    typography: {
      color: 'black',
    },
  },
  subMenuIcon: {
    typography: {
      color: 'black',
    },
  },
};

const ACCORDION_DROPDOWN_ICON_STYLE = {
  mainMenuIcon: {
    padding: {
      left: {
        value: 20,
        unit: 'px',
      },
      right: {
        value: 20,
        unit: 'px',
      },
    },
    typography: {
      color: 'black',
    },
  },
  subMenuIcon: {
    typography: {
      color: 'black',
    },
    padding: {
      left: {
        value: 20,
        unit: 'px',
      },
      right: {
        value: 20,
        unit: 'px',
      },
    },
  },
};

const ACCORDION_ITEM_PADDING = {
  top: {
    unit: 'px',
    value: '12',
  },
  bottom: {
    unit: 'px',
    value: '12',
  },
  left: {
    unit: 'px',
    value: '40',
  },
};
const ACCORDION_MENU_DEFAULTS = {
  descendants: {
    item: {
      padding: ACCORDION_ITEM_PADDING,
      border: ACCORDION_ITEM_BORDER,
    },
    link: {
      typography: {
        color: 'black',
        size: {
          value: 14,
          unit: 'px',
        },
      },
    },
    'submenu-item': {
      padding: ACCORDION_ITEM_PADDING,
      border: ACCORDION_ITEM_BORDER,
    },
    'submenu-item-link': {
      typography: {
        color: 'black',
        size: {
          value: 14,
          unit: 'px',
        },
      },
    },
    ...ACCORDION_DROPDOWN_ICON_STYLE,
  },
};

const HORIZONTAL_MENU_ITEM_PADDING = {
  top: {
    value: '10',
    unit: 'px',
  },
  right: {
    value: '20',
    unit: 'px',
  },
  bottom: {
    value: '10',
    unit: 'px',
  },
  left: {
    value: '20',
    unit: 'px',
  },
};
const HORIZONTAL_MENU_ITEM_MARGIN = {
  top: {
    value: '0',
    unit: 'px',
  },
  right: {
    value: '10',
    unit: 'px',
  },
  bottom: {
    value: '0',
    unit: 'px',
  },
  left: {
    value: '10',
    unit: 'px',
  },
};

const VERTICAL_MENU_DEFAULTS = {
  descendants: {
    innerMenu: {
      justifyContent: HORIZONTAL_ALIGN_OPTIONS_VALUES.LEFT,
    },
    item: {
      background: {
        color: '#BDD2FF',
      },
      border: {
        top: {
          color: 'white',
          style: 'solid',
        },
        left: {
          color: 'white',
          style: 'solid',
        },
        right: {
          color: 'white',
          style: 'solid',
        },
        bottom: {
          width: {
            value: 1,
            unit: 'px',
          },
          style: 'solid',
          color: 'white',
        },
      },
      padding: HORIZONTAL_MENU_ITEM_PADDING,
      states: {
        hover: {
          typography: {
            color: '#363636',
          },
          background: {
            color: '#CFDEFF',
          },
        },
      },
    },
    link: {
      typography: {
        color: '#1133aa',
        size: {
          value: 14,
          unit: 'px',
        },
      },
    },
    submenu: {
      margin: {
        left: {
          value: 5,
          unit: 'px',
        },
        right: {
          value: 5,
          unit: 'px',
        },
      },
    },
    'submenu-item': {
      background: {
        color: '#AABDE6',
      },
      border: {
        top: {
          style: 'solid',
          color: 'white',
        },
        left: {
          style: 'solid',
          color: 'white',
        },
        right: {
          style: 'solid',
          color: 'white',
        },
        bottom: {
          radius: {
            left: {
              value: 2,
              unit: 'px',
            },
            right: {
              value: 2,
              unit: 'px',
            },
          },
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'white',
        },
      },
      states: {
        hover: {
          typography: {
            color: '#363636',
          },
          background: {
            color: '#CFDEFF',
          },
        },
      },
      padding: HORIZONTAL_MENU_ITEM_PADDING,
    },
    'submenu-item-link': {
      typography: {
        color: '#1133aa',
        size: {
          value: 14,
          unit: 'px',
        },
      },
    },
    firstSubmenuBefore: {
      margin: {
        left: {
          left: {
            value: 5,
            unit: 'px',
          },
        },
      },
      width: {
        value: 5,
        unit: 'px',
      },
    },
    ...DROPDOWN_ICON_STYLE,
  },
};

const HORIZONTAL_MENU_DEFAULTS = {
  descendants: {
    innerMenu: {
      justifyContent: HORIZONTAL_ALIGN_OPTIONS_VALUES.LEFT,
    },
    item: {
      margin: HORIZONTAL_MENU_ITEM_MARGIN,
      padding: HORIZONTAL_MENU_ITEM_PADDING,
    },
    link: {
      typography: {
        color: 'black',
        size: {
          value: '14',
        },
      },
      states: {
        hover: {
          typography: {
            color: '#d8d8d8',
          },
        },
      },
    },
    submenu: {
      background: {
        color: '#ffffff',
      },
      margin: {
        left: {
          value: 5,
          unit: 'px',
        },
        right: {
          value: 5,
          unit: 'px',
        },
      },
    },
    'submenu-item': {
      padding: HORIZONTAL_MENU_ITEM_PADDING,
      border: {
        bottom: {
          width: {
            value: '1',
            unit: 'px',
          },
          style: 'solid',
          color: 'rgba(128,128,128,.2)',
        },
      },
      states: {
        hover: {
          background: {
            color: '#F8F8F8',
          },
        },
      },
    },
    'submenu-item-link': {
      typography: {
        color: '#6B7C93',
        size: {
          value: 14,
          unit: 'px',
        },
      },
    },
    'hover-effect-border': {
      background: {
        color: 'white',
      },
      height: {
        value: '3',
        unit: 'px',
      },
    },
    'hover-effect-background': {
      background: {
        color: 'white',
      },
      border: {
        top: {
          radius: {
            left: {
              unit: '%',
              value: '0',
            },
            right: {
              unit: '%',
              value: '0',
            },
          },
        },
        bottom: {
          radius: {
            left: {
              unit: '%',
              value: '0',
            },
            right: {
              unit: '%',
              value: '0',
            },
          },
        },
      },
    },
    firstSubmenu: {
      margin: {
        top: {
          value: 0,
          unit: 'px',
        },
      },
    },
    firstSubmenuBefore: {
      height: {
        value: 0,
        unit: 'px',
      },
      width: {
        value: 100,
        unit: '%',
      },
    },
    ...DROPDOWN_ICON_STYLE,
  },
};

let props = {
  menu: null,
  horizontalAlign: HorizontalAlignValues.LEFT,
  showOffscreenMenuOn: SHOW_OFFSCREN_MENU_ON.MOBILE,
  hoverEffect: {
    enabled: false,
    group: {
      border: {
        transition: HOVER_EFFECT_BORDER_TRANSITION_VALUES.GROW_FROM_LEFT,
      },
      background: {
        transition: HOVER_EFFECT_BACKGROUND_TRANSITION_VALUES.GROW_DOWN,
      },
    },
    type: HOVER_EFFECT_TYPE_VALUES.NONE,
    activeGroup: HOVER_EFFECT_ACTIVE_GROUP_VALUES.NO_GROUP,
  },
};

let localProps = {
  showShoppingCart: false,
  hideSubmenu: false,
  _isOffcanvasMenu: false,
  wordpressThemeLocation: {
    id: null,
    label: null,
  },
};

let horizontalMenuProps = props;
let horizontalMenuStyle = {
  ...HORIZONTAL_MENU_DEFAULTS,
};

let verticalMenuProps = props;
let verticalMenuStyle = {
  ...VERTICAL_MENU_DEFAULTS,
};

let accordionMenuProps = props;
let accordionMenuStyle = {
  ...ACCORDION_MENU_DEFAULTS,
};

const menuStructureByLayoutTypeValues = {
  HORIZONTAL: 'horizontal',
  VERTICAL: 'vertical',
  ACCORDION: 'accordion',
};
export const menuStructureByLayoutType = {
  [menuStructureByLayoutTypeValues.HORIZONTAL]: defaultNodeStructure({
    style: horizontalMenuStyle,
    props: horizontalMenuProps,
    localProps,
  }),
  [menuStructureByLayoutTypeValues.VERTICAL]: defaultNodeStructure({
    style: verticalMenuStyle,
    props: verticalMenuProps,
    localProps,
  }),
  [menuStructureByLayoutTypeValues.ACCORDION]: defaultNodeStructure({
    style: accordionMenuStyle,
    props: accordionMenuProps,
    localProps,
  }),
};

const WORDPRESS_MENU_CLASS = 'colibri-menu';
const WORDPRESS_MENU_CONTAINER_SELECTOR = ' div > .colibri-menu-container';

const WORDPRESS_MENU_UL = `> ${WORDPRESS_MENU_CONTAINER_SELECTOR} > ul.${WORDPRESS_MENU_CLASS}`;
const WORDPRESS_SUBMENU_UL = `${WORDPRESS_MENU_UL} li > ul`;

export const settings = {
  presets: true,
  states: [],
  styledComponents: [
    {name: 'menu', label: 'Main menu', value: '', default: true, states: []},
    {
      name: 'innerMenu',
      value: 'innerMenu',
      internal: true,
      selector: `${WORDPRESS_MENU_UL}`,
    },
    {
      name: 'item',
      value: 'item',
      label: 'Main menu button',
      selector: state => {
        if (state === 'menuButtonActive') {
          return `${WORDPRESS_MENU_UL} > li\${state}, ${WORDPRESS_MENU_UL} > li\${state}:hover, ${WORDPRESS_MENU_UL} > li\${state}._h_state_hover`;
        }

        if (state === 'hover') {
          return ` ${WORDPRESS_MENU_UL} > li\${state}, ${WORDPRESS_MENU_UL} > li.hover`;
        }

        return `${WORDPRESS_MENU_UL} > li\${state}`;
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'link',
      value: 'link',
      internal: true,
      selector: state => {
        if (state === 'menuButtonActive') {
          return ` ${WORDPRESS_MENU_UL} > li\${state} > a, ${WORDPRESS_MENU_UL} > li\${state} > a:hover, ${WORDPRESS_MENU_UL} > li\${state} > a._h_state_hover`;
        }

        if (state === 'hover') {
          return ` ${WORDPRESS_MENU_UL} > li\${state} > a, ${WORDPRESS_MENU_UL} > li.hover  > a`;
        }

        return `${WORDPRESS_MENU_UL} > li\${state} > a`;
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'submenu',
      value: 'submenu',
      label: 'Submenu',
      selector: `${WORDPRESS_SUBMENU_UL}`,
    },
    {
      name: 'submenu-item',
      value: 'submenu-item',
      label: 'Submenu button',
      selector: state => {
        if (state === 'menuButtonActive') {
          return `${WORDPRESS_SUBMENU_UL} li\${state}, ${WORDPRESS_SUBMENU_UL} > li\${state}:hover, ${WORDPRESS_SUBMENU_UL} > li\${state}._h_state_hover`;
        }

        if (state === 'hover') {
          return ` ${WORDPRESS_SUBMENU_UL} > li\${state}, ${WORDPRESS_SUBMENU_UL} > li.hover`;
        }

        return `${WORDPRESS_SUBMENU_UL}  li\${state}`;
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'submenu-item-link',
      value: 'submenu-item-link',
      internal: true,
      selector: state => {
        if (state === 'menuButtonActive') {
          return `${WORDPRESS_SUBMENU_UL} > li\${state} > a, ${WORDPRESS_SUBMENU_UL} > li\${state} > a:hover, ${WORDPRESS_SUBMENU_UL} > li\${state} > a._h_state_hover`;
        }

        if (state === 'hover') {
          return ` ${WORDPRESS_SUBMENU_UL} > li\${state} > a, ${WORDPRESS_SUBMENU_UL} > li.hover  > a`;
        }

        return `${WORDPRESS_SUBMENU_UL} > li\${state} > a`;
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'hover-effect-border',
      value: 'hover-effect-border',
      internal: true,
      selector: `${WORDPRESS_MENU_UL}.bordered-active-item > li::after,
      ul.${WORDPRESS_MENU_CLASS}.bordered-active-item > li::before`,
    },
    {
      name: 'hover-effect-background',
      value: 'hover-effect-background',
      internal: true,
      selector: `${WORDPRESS_MENU_UL}.solid-active-item > li::after,
      ul.${WORDPRESS_MENU_CLASS}.solid-active-item > li::before`,
    },
    {
      name: 'firstSubmenu',
      value: 'firstSubmenu',
      internal: true,
      selector: `${WORDPRESS_MENU_UL} > li > ul`,
    },
    {
      name: 'firstSubmenuBefore',
      value: 'firstSubmenuBefore',
      internal: true,
      selector: `${WORDPRESS_MENU_UL} > li > ul::before`,
    },
    {
      name: 'mainMenuIcon',
      value: 'mainMenuIcon',
      internal: true,
      selector: state => {
        if (state === 'menuButtonActive') {
          return [
            `${WORDPRESS_MENU_UL} li\${state} > a > svg`,
            `${WORDPRESS_MENU_UL} > li\${state}:hover > a > svg`,
            `${WORDPRESS_MENU_UL} > li\${state}._h_state_hover > a > svg`,

            `${WORDPRESS_MENU_UL} li\${state} > a > .arrow-wrapper`,
            `${WORDPRESS_MENU_UL} > li\${state}:hover > a > .arrow-wrapper`,
            `${WORDPRESS_MENU_UL} > li\${state}._h_state_hover > a > .arrow-wrapper`,
          ].join(',');
        }

        if (state === 'hover') {
          return [
            `${WORDPRESS_MENU_UL} > li\${state}  > a > svg`,
            `${WORDPRESS_MENU_UL} > li.hover  > a > svg`,

            `${WORDPRESS_MENU_UL} > li\${state}  > a > .arrow-wrapper`,
            `${WORDPRESS_MENU_UL} > li.hover  > a > .arrow-wrapper`,
          ].join(',');
        }

        return [
          `${WORDPRESS_MENU_UL}  li\${state} > a > svg`,
          `${WORDPRESS_MENU_UL}  li\${state} > a >  .arrow-wrapper`,
        ].join(',');
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'subMenuIcon',
      value: 'subMenuIcon',
      internal: true,
      selector: state => {
        if (state === 'menuButtonActive') {
          return [
            `${WORDPRESS_SUBMENU_UL} li\${state} > a > svg`,
            `${WORDPRESS_SUBMENU_UL} > li\${state}:hover > a > svg`,
            `${WORDPRESS_SUBMENU_UL} > li\${state}._h_state_hover > a > svg`,

            `${WORDPRESS_SUBMENU_UL} li\${state} > a > .arrow-wrapper`,
            `${WORDPRESS_SUBMENU_UL} > li\${state}:hover > a > .arrow-wrapper`,
            `${WORDPRESS_SUBMENU_UL} > li\${state}._h_state_hover > a > .arrow-wrapper`,
          ].join(',');
        }

        if (state === 'hover') {
          return [
            `${WORDPRESS_SUBMENU_UL} > li\${state}  > a > svg`,
            `${WORDPRESS_SUBMENU_UL} > li.hover  > a > svg`,

            `${WORDPRESS_SUBMENU_UL} > li\${state}  > a > .arrow-wrapper`,
            `${WORDPRESS_SUBMENU_UL} > li.hover  > a > .arrow-wrapper`,
          ].join(',');
        }

        return [
          `${WORDPRESS_SUBMENU_UL}  li\${state} > a > svg`,
          `${WORDPRESS_SUBMENU_UL}  li\${state} > a >  .arrow-wrapper`,
        ].join(',');
      },
      states: ['hover', 'menuButtonActive'],
    },
    {
      name: 'submenuFirstLi',
      value: 'submenuFirstLi',
      internal: true,
      selector: `${WORDPRESS_SUBMENU_UL} > li:first-child`,
    },
    {
      name: 'submenuLastLi',
      value: 'submenuLastLi',
      internal: true,
      selector: `${WORDPRESS_SUBMENU_UL} > li:last-child`,
    },
  ],
};

let accordionSettings = _.cloneDeep(settings);

_.set(
  accordionSettings,
  'styledComponents[2].selector',
  _.get(accordionSettings, 'styledComponents[3].selector'),
);

_.set(
  accordionSettings,
  'styledComponents[5].selector',
  _.get(accordionSettings, 'styledComponents[6].selector'),
);

export const horizontalMenuSettings = {
  nodeStructure:
    menuStructureByLayoutType[menuStructureByLayoutTypeValues.HORIZONTAL],
  ...settings,
};
export const verticalMenuSettings = {
  nodeStructure:
    menuStructureByLayoutType[menuStructureByLayoutTypeValues.VERTICAL],
  ...settings,
};
export const accordionMenuSettings = {
  nodeStructure:
    menuStructureByLayoutType[menuStructureByLayoutTypeValues.ACCORDION],
  ...accordionSettings,
};
