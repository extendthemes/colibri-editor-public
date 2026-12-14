import baseSettings from '@/page-components/icon/settings';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';

let hideControls = {
  link: true,
  align: true,
};
let menuItems = [DEFAULT_MENU_ITEMS.EDIT, DEFAULT_MENU_ITEMS.DELETE];
let presetNodePath = 'parent';
let overWrittenSettings = {
  ...baseSettings,
  presetNodePath,
  menuItems,
  hideControls,
};

export default overWrittenSettings;
