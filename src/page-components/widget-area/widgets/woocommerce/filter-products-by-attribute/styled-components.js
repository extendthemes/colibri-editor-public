const WIDGET_SELECTOR = '.widget.widget_layered_nav';
const TITLE_SELECTOR = `${WIDGET_SELECTOR} .widgettitle`;
const LIST_SELECTOR = `${WIDGET_SELECTOR} .woocommerce-widget-layered-nav-list`;
const LIST_ITEM_SELECTOR = `${LIST_SELECTOR} li`;
const LIST_LINK_SELECTOR = `${LIST_ITEM_SELECTOR} a:not(.wp-block-button__link)`;
export default [
  {
    label: 'Widget Box',
    name: 'widget-box',
    value: 'widget-box',
    default: true,
    selector: WIDGET_SELECTOR,
    states: ['hover'],
  },
  {
    label: 'Widget Title',
    name: 'widget-title',
    value: 'widget-title',
    selector: TITLE_SELECTOR,
    states: ['hover'],
  },
  {
    label: 'Widget List ',
    name: 'widget-list',
    value: 'widget-list',
    selector: LIST_SELECTOR,
  },
  {
    label: 'Widget List Item',
    name: 'widget-list-item',
    value: 'widget-list-item',
    selector: LIST_ITEM_SELECTOR,
    states: ['hover'],
  },
  {
    label: 'Widget List Item Link',
    name: 'widget-list-item-link',
    value: 'widget-list-item-link',
    selector: LIST_LINK_SELECTOR,
    states: ['hover', 'visited'],
  },
];
