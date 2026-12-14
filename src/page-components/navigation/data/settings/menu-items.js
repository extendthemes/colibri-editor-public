import { SECTION_ITEMS } from '@/page-components/section/data/settings/menu-items';
import { openLayoutStructure } from '@/page-components/hero-section/data/settings/menu-items';

const CHANGE_NAV_LAYOUT = {
  label: 'Change nav  layout',
  id: 'changeLayout',
  action: openLayoutStructure,
};
const NAV_SETTINGS = {
  id: 'navSettings',
  label: 'Nav settings',
  action: openLayoutStructure,
  divided: true,
};
const menuItems = [
  SECTION_ITEMS.CHANGE_BACKGROUND,
  CHANGE_NAV_LAYOUT,
  NAV_SETTINGS,
];

export default menuItems;
