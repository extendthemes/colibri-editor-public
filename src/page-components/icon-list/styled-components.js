import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    label: 'List container',
    name: 'icon-list',
    value: 'icon-list',
    selector: '.ul-list-icon',
    default: true,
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
    states: ['hover'],
  },
  {
    label: 'List Item',
    name: 'list-item',
    value: 'list-item',
    selector: '.list-item-text-wrapper',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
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
    states: ['hover'],
  },
  {
    label: 'Links',
    name: 'links',
    value: 'links',
    selector: 'a, a span.list-text',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
        STYLE_TAB_ITEMS.boxShadow,
      ],
      link: {
        [STYLE_TAB_ITEMS.background]: 'only-link-el',
        [STYLE_TAB_ITEMS.border]: 'only-link-el',
        [STYLE_TAB_ITEMS.spacing]: 'only-link-el',
      },
      filters: {
        background: {
          types: [
            BACKGROUND_TYPES_VALUES.GRADIENT,
            BACKGROUND_TYPES_VALUES.IMAGE,
          ],
        },
      },
    },
    states: ['hover', 'visited'],
  },

  {
    name: 'only-link-el',
    value: 'only-link-el',
    selector: 'a .list-item-text-wrapper',
    internal: true,
  },

  {
    label: 'Text',
    name: 'text',
    value: 'text',
    selector: '.list-text',
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.typography,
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
    states: ['hover'],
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
    states: ['hover'],
  },
  {
    label: 'Divider',
    name: 'divider',
    value: 'divider',
    selector: '.list-divider',
    internal: true,
  },
  {
    name: 'containerDivider',
    value: 'containerDivider',
    selector: '.list-container-divider',
    internal: true,
  },
];
