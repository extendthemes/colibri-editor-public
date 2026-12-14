import styledComponents from './styled-components';
import { buttonDefaultStructure as nodeStructure } from '@/page-components/button/defaults';
import menuItems from './data/settings/menu-items';
const ButtonSettings = {
  styledComponents,
  background: {
    types: ['none', 'image', 'gradient'],
  },
  presets: true,
  nodeStructure,
  menuItems,
  overlay: { selector: '.h-button' },
};

export { ButtonSettings };
