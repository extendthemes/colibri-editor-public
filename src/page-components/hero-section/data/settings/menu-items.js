import { SECTION_ITEMS } from '@/page-components/section/data/settings/menu-items';
import { menuItems as panelsMenuItems } from '@/store/constants';

const openLayoutStructure = vNode => {
  vNode.select();
  let menuItems = panelsMenuItems;
  let optionsMenu = menuItems.optionsMenu;
  let options = {
    tab: 'content',
    section: 'layoutStructure',
    modelId: vNode.modelId,
  };
  vNode.$store.dispatch('ui/openSidebarMenuItem', {
    name: optionsMenu,
    options,
  });
};
const CHANGE_HERO_LAYOUT = {
  label: 'Change hero layout',
  id: 'changeHeroLayout',
  action: openLayoutStructure,
};
const HERO_SETTINGS = {
  id: 'heroSettings',
  label: 'Hero settings',
  action: openLayoutStructure,
  divided: true,
};
const menuItems = [
  SECTION_ITEMS.CHANGE_BACKGROUND,
  CHANGE_HERO_LAYOUT,
  HERO_SETTINGS,
];

export { openLayoutStructure };

export default menuItems;
