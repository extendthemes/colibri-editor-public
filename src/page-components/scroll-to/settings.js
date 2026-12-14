import { nodeStructure } from './defaults';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import styledComponents from './styled-components';

const background = {
  types: ['none', 'image', 'gradient'],
};

let menuItems = [DEFAULT_MENU_ITEMS.EDIT, DEFAULT_MENU_ITEMS.DELETE];

let settings = {
  presets: true,
  isLayout: true,
  menuItems,
  background,
  nodeStructure,
  styledComponents,
};

export { nodeStructure, background, settings };
export default settings;
