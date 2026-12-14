
import { WIDGET_WOO_ELEMENTS } from '../constants';

const name = WIDGET_WOO_ELEMENTS.FILTER_PRODUCTS_BY_PRICE;

export default {
  name,
  element: {
    category: 'Widgets',
    label: 'Filter Products By Price Widget',
    index: 18,
    indexGroup: 1,
    icon: 'colibri-generic',
    value: {
      name,
    },
  },
};
