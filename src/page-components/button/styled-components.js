import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';
import { statesById } from '@/common/node-structure/states';

export default [
  {
    name: 'outer',
    value: 'outer',
    internal: true,
    default: false,
  },
  {
    label: 'Button',
    name: 'button',
    value: '',
    default: true,
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typography,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover', 'active'],
    statesOverrides: {
      hover: {
        selector: ':hover,&:focus',
        previewSelector: statesById.hover.previewSelector,
      },
    },
  },
  {
    label: 'Icon',
    name: 'icon',
    value: 'icon',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover', 'active'],
    stateHolder: 'button',
  },
];
