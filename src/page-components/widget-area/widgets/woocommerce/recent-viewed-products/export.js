
import { WIDGET_WOO_ELEMENTS } from '../constants';

const name = WIDGET_WOO_ELEMENTS.RECENT_VIEWED_PRODUCTS;

export default {
  name,
  element: {
    category: 'Widgets',
    label: 'Recent Viewed Products Widget',
    index: 18,
    indexGroup: 1,
    icon: 'colibri-generic',
    value: { name },
  },
};
