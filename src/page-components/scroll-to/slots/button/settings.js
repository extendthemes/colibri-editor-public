import { ButtonSettings as baseSettings } from '@/page-components/button/settings';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';

let menuItems = [DEFAULT_MENU_ITEMS.EDIT, DEFAULT_MENU_ITEMS.DELETE];

let presetNodePath = 'parent.parent';

let overWrittenSettings = {
  ...baseSettings,
  presetNodePath,
  menuItems,
};

export default overWrittenSettings;
