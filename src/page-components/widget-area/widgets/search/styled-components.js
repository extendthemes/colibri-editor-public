import {STYLE_TAB_ITEMS} from "@/common/node-structure/settings";
import {BACKGROUND_TYPES_VALUES} from "@/common/node-structure/styles/background/background";

export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    selector: '.widget.widget_search',
    default: true,
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_search h1,' +
      '.widget.widget_search h2,' +
      '.widget.widget_search h3,' +
      '.widget.widget_search h4,' +
      '.widget.widget_search h5,' +
      '.widget.widget_search h6',
    states: ['hover'],
  },
  {
    name: 'widgetContentContainer',
    value: 'widgetContentContainer',
    selector: '.widget.widget_search .colibri-widget-content-container',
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
  {
    label: 'Widget Input',
    name: 'widget-input',
    value: 'widget-input',
    selector: '.widget.widget_search input:not([type="submit"])',
    states: ['hover', 'focus'],
  },
  {
    label: 'Widget Input Placeholder',
    name: 'widget-input-placeholder',
    value: 'widget-input-placeholder',
    selector: '.widget.widget_search input:not([type="submit"])::placeholder',
    states: ['hover', 'focus'],
    internal: true,
  },
  {
    label: 'Widget Button',
    name: 'widget-button',
    value: 'widget-button',
    selector: [
      '.widget.widget_search input[type="submit"]',
      '.widget.widget_search button[type="submit"]',
    ].join(','),
    states: ['hover'],
  },

  {
    label: 'Widget Button Text',
    name: 'widget-button-text',
    value: 'widget-button-text',
    selector: ['.widget.widget_search input[type="submit"]'].join(','),
    states: ['hover'],
    internal: true,
  },
  {
    label: 'Widget Button Icon',
    name: 'widget-button-icon',
    value: 'widget-button-icon',
    selector: ['.widget.widget_search button[type="submit"]'].join(','),
    states: ['hover'],
    internal: true,
  },
];
