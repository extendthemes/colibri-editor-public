import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import _ from '@/common/utils/lodash';

const menuItems = [
  DEFAULT_MENU_ITEMS.EDIT,
  _.merge({}, DEFAULT_MENU_ITEMS.DUPLICATE, {
    pro: false,
    disabled: () => false,
    action: vNode => {
      vNode.duplicate();
    },
  }),
  DEFAULT_MENU_ITEMS.COPY_STYLE,
  DEFAULT_MENU_ITEMS.PASTE_STYLE,
  DEFAULT_MENU_ITEMS.DELETE,
];

export default menuItems;
