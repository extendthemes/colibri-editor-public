import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    default: true,
    selector: '.widget.widget_pages',
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_pages h1,' +
      '.widget.widget_pages h2,' +
      '.widget.widget_pages h3,' +
      '.widget.widget_pages h4,' +
      '.widget.widget_pages h5,' +
      '.widget.widget_pages h6',
    states: ['hover'],
  },
  {
    name: 'widgetContentContainer',
    value: 'widgetContentContainer',
    selector: '.widget.widget_pages .colibri-widget-content-container',
    states: [],
    advancedStyle: {
      items: [
        STYLE_TAB_ITEMS.background,
        STYLE_TAB_ITEMS.border,
        STYLE_TAB_ITEMS.spacing,
        STYLE_TAB_ITEMS.boxShadow,
        STYLE_TAB_ITEMS.typographyForContainer,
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
  },
];
