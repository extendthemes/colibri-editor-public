import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';

export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    selector: '.widget.widget_recent_entries',
    default: true,
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector:
      '.widget.widget_recent_entries h1,' +
      '.widget.widget_recent_entries h2,' +
      '.widget.widget_recent_entries h3,' +
      '.widget.widget_recent_entries h4,' +
      '.widget.widget_recent_entries h5,' +
      '.widget.widget_recent_entries h6',
    states: ['hover'],
  },
  {
    name: 'widgetContentContainer',
    value: 'widgetContentContainer',
    selector: '.widget.widget_recent_entries .colibri-widget-content-container',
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
    label: 'Widget List ',
    name: 'widget-list',
    value: 'widget-list',
    selector:
      '.widget.widget_recent_entries ul,.widget.widget_recent_entries ol',
    states: [],
  },
  {
    label: 'Widget List Item',
    name: 'widget-list-item',
    value: 'widget-list-item',
    selector:
      '.widget.widget_recent_entries ul li,' +
      '.widget.widget_recent_entries ol li',
    states: ['hover'],
  },
  {
    label: 'Widget List Item Link',
    name: 'widget-list-item-link',
    value: 'widget-list-item-link',
    selector: '.widget.widget_recent_entries  ul li a:not(.wp-block-button__link)',
    states: ['hover', 'visited'],
  },
];
