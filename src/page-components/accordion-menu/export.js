import {
  getAccordionMenu,
  onImport,
} from '@/page-components/menu/data/content-defaults';
import { MENU_COMPONENT_NAMES } from '@/page-components/menu/index';
import { ELEMENTS } from '@/page-components/components-list';

export default [
  {
    name: MENU_COMPONENT_NAMES.ACCORDION,
    element: {
      category: 'Components',
      label: 'Accordion menu',
      indexGroup: 3,
      index: 1,
      icon: 'colibri-accordion-menu',
      value: getAccordionMenu,
    },
    onImport: onImport(ELEMENTS.ACCORDION_MENU),
  },
];
