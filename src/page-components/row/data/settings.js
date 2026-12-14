import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { rowDefaultStructure } from '@/page-components/row/data/defaults';
import menuItems from '@/page-components/row/data/settings/menu-items';
import RowMenu from '@/page-components/row/ui/RowMenu';
import styledComponents from './styled-components';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.shapeDividers,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
  STYLE_TAB_ITEMS.transform,
];

const settings = {
  styledComponents,
  isLayout: true,
  isRowBased: true,
  background: {
    types: ['none', 'image', 'gradient', 'video', 'slideshow'],
    image: {
      showParallax: true,
      featuredImage: {
        show: true,
      },
    },
    showOverlayOptions: true,
  },
  styleTabItems,
  nodeStructure: rowDefaultStructure,
  menuItems,
  ui: {
    menuComponent: RowMenu,
  },
};

export { settings as RowSettings };
