import iconConfig from '@/page-components/icon/index';
import { iconDefaultStructure } from '@/page-components/icon/data/defaults';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];

const settings = {
  contentProps: iconConfig.contentProps,
  styledComponents: [
    {
      name: 'icon',
      value: 'icon',
      states: ['hover'],
      default: true,
    },
    {
      name: 'container',
      value: '',
      container: true,
    },
  ],
  presets: true,
  styleTabItems,
  nodeStructure: iconDefaultStructure,
};

export default settings;
