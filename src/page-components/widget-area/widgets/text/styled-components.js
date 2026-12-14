import {STYLE_TAB_ITEMS} from "@/common/node-structure/settings";
import {BACKGROUND_TYPES_VALUES} from "@/common/node-structure/styles/background/background";

export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    default: true,
    selector: '.widget.widget_text:not(.widget_custom_html)',
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_text:not(.widget_custom_html) h1,' +
      '.widget.widget_text:not(.widget_custom_html) h2,' +
      '.widget.widget_text:not(.widget_custom_html) h3,' +
      '.widget.widget_text:not(.widget_custom_html) h4,' +
      '.widget.widget_text:not(.widget_custom_html) h5,' +
      '.widget.widget_text:not(.widget_custom_html) h6',
    states: ['hover'],
  }, {
    name: 'widgetContentContainer',
    value: 'widgetContentContainer',
    selector: '.widget.widget_text:not(.widget_custom_html) .colibri-widget-content-container',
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
