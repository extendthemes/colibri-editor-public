import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import { columnDefaultStructure } from '@/page-components/column/data/defaults';
import menuItems from './data/settings/menu-items';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.shapeDividers,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
  STYLE_TAB_ITEMS.transform,
];

const styledComponents = [
  {
    name: 'inner',
    value: '',
    default: true,
    backgroundWrapper: true,
  },
  {
    name: 'outer',
    value: 'outer',
    internal: true,
    container: true,
  },

  {
    name: 'v-space',
    value: 'v-space',
    internal: true,
    selector: '> .h-y-container > *:not(:last-child)',
  },
];

let ColumnSettings = {
  isLayout: true,
  overlay: { selector: '.h-column__inner' },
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
  styledComponents,
  styleTabItems,
  nodeStructure: columnDefaultStructure,
  menuItems,
};

export { ColumnSettings };
