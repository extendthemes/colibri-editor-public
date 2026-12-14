const WIDGET_SELECTOR = '.widget.widget_product_search';
const TITLE_SELECTOR = `${WIDGET_SELECTOR} .widgettitle`;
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
];
