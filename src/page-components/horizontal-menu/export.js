import {
  getHorizontalMenu,
  onImport,
} from '@/page-components/menu/data/content-defaults';
import { MENU_COMPONENT_NAMES } from '@/page-components/menu/index';
import { ELEMENTS } from '@/page-components/components-list';
export default [
  {
    name: MENU_COMPONENT_NAMES.HORIZONTAL,
    element: {
      category: 'Components',
      label: 'Dropdown menu',
      indexGroup: 3,
      index: 2,
      icon: 'colibri-dropdown-menu',
      value: getHorizontalMenu,
    },
    onImport: onImport(ELEMENTS.HORIZONTAL_MENU),
  },
];
