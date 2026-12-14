import {STYLE_TAB_ITEMS} from "@/common/node-structure/settings";
import {BACKGROUND_TYPES_VALUES} from "@/common/node-structure/styles/background/background";

export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    default: true,
    selector: '.widget.widget_tag_cloud',
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_tag_cloud h1,' +
      '.widget.widget_tag_cloud h2,' +
      '.widget.widget_tag_cloud h3,' +
      '.widget.widget_tag_cloud h4,' +
      '.widget.widget_tag_cloud h5,' +
      '.widget.widget_tag_cloud h6',
    states: ['hover'],
  }, {
    name: 'widgetContentContainer',
    value: 'widgetContentContainer',
    selector: '.widget.widget_tag_cloud .colibri-widget-content-container',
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
