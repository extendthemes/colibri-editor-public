import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    label: 'Container',
    name: 'outer',
    value: '',
    default: true,
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.border,
      ],
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.NONE,
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
  },

  {
    label: 'Text Logo',
    name: 'text',
    value: 'text',
    selector: 'a, .logo-text',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.typography,
      ],
      link: {
        background: 'logo-text',
        spacing: 'logo-text',
        border: 'logo-text',
        typography: {
          lineHeight: 'logo-text',
          size: 'logo-text',
        },
      },
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.NONE,
            BACKGROUND_TYPES_VALUES.GRADIENT,
          ],
        },
      },
    },
    states: ['hover'],
  },

  {
    label: 'Image Logo',
    name: 'image',
    value: 'image',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.border,
      ],
      filters: {
        spacing: {
          padding: false,
          margin: true,
        },
      },
    },
    states: ['hover'],
  },

  {
    name: 'logo-text',
    value: 'logo-text',
    selector: '.logo-text',
    internal: true,
  },
];
