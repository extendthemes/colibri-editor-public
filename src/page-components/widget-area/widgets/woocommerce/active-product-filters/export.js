import { WIDGET_WOO_ELEMENTS } from '../constants';

const name = WIDGET_WOO_ELEMENTS.ACTIVE_PRODUCT_FILTERS;

export default {
  name,
  element: {
    category: 'Widgets',
    label: 'Active Product Filters Widget',
    index: 18,
    indexGroup: 1,
    icon: 'colibri-generic',
    value: {
      name,
    },
  },
};
