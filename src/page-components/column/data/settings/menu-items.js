import AddColumnClass from './menu-items/add-column-class';
import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import _ from '@/common/utils/lodash';

const menuItems = [
  DEFAULT_MENU_ITEMS.EDIT,
  {
    id: 'add',
    icon: 'font-awesome/plus',
    action: vNode => {
      new AddColumnClass(vNode);
    },
    label: 'Add new column',
  },
  DEFAULT_MENU_ITEMS.DUPLICATE,
  DEFAULT_MENU_ITEMS.COPY_STYLE,
  DEFAULT_MENU_ITEMS.PASTE_STYLE,
  DEFAULT_MENU_ITEMS.DELETE,
];

export default menuItems;
