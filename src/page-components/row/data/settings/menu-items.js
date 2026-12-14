import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import AddColumnClass from './menu-items/AddColumnClass';
import { Row } from '@/page-components/row/index';
import { defaultElement as rowDefaultElement } from '@/page-components/row/data/defaults';
import _ from '@/common/utils/lodash';

const addRowBelow = vNode => {
  vNode.$store.dispatch('page/ADD_NODE', {
    element: rowDefaultElement,
    parentId: vNode.model.parentId,
    after: vNode.modelId,
  });
};
const addRowAbove = vNode => {
  vNode.$store.dispatch('page/ADD_NODE', {
    element: rowDefaultElement,
    parentId: vNode.model.parentId,
    before: vNode.modelId,
  });
};

const columnShowFunc = vNode => {
  let equalWidth = vNode.getProp('layout.equalWidth');
  if (equalWidth) {
    return false;
  }

  return true;
};

const gridShowFunc = vNode => {
  let equalWidth = vNode.getProp('layout.equalWidth');
  if (equalWidth) {
    return true;
  }

  return false;
};

const getItemsPerRowSubmenu = () => {
  let itemsPerRow = Row.Ui.itemsPerRow;
  let result = itemsPerRow.map((item, index) => {
    return {
      id: `itemsPerRow${index}`,
      label: `${item.value} item${item.value > 1 ? 's' : ''}`,
      action: vNode => {
        selectLayoutStructure(vNode);
        vNode.setPropInMedia('layout.itemsPerRow', item.value);
      },
    };
  });

  return result;
};

const selectLayoutStructure = vNode => {
  vNode.select();
  let modelId = _.get(vNode.model, 'id');
  let menuItems = vNode.$store.getters['ui/sidebarMenuItems'];
  let optionsMenu = menuItems.optionsMenu;
  let options = {
    tab: 'content',
    section: 'layoutStructure',
    modelId,
  };
  vNode.$store.dispatch('ui/openSidebarMenuItem', {
    name: optionsMenu,
    options,
  });
};

const menuItems = [
  {
    id: 'addColumn',
    icon: 'font-awesome/plus',
    action: vNode => {
      let rowModel = vNode.model;
      new AddColumnClass(vNode, rowModel);
    },
    label: 'Add column',
  },
  {
    id: 'edit',
    icon: 'font-awesome/pencil-alt',
    action: vNode => {
      vNode.select();
    },
    label: 'Edit row',
  },
  DEFAULT_MENU_ITEMS.DUPLICATE,
  {
    id: 'addRowAbove',
    icon: 'font-awesome/plus',
    action: vNode => {
      addRowAbove(vNode);
    },
    divided: true,
    label: 'Add row above',
  },
  {
    id: 'addRowBelow',
    icon: 'font-awesome/plus',
    action: vNode => {
      addRowBelow(vNode);
    },
    label: 'Add row below',
  },
  {
    id: 'itemsPerRow',
    show: gridShowFunc,
    divided: true,
    action: vNode => {},
    submenu: getItemsPerRowSubmenu(),
    label: 'Items per row',
  },
  {
    id: 'reorderItem',
    show: gridShowFunc,
    action: selectLayoutStructure,
    label: 'Reorder items',
  },
  DEFAULT_MENU_ITEMS.COPY_STYLE,
  DEFAULT_MENU_ITEMS.PASTE_STYLE,
  DEFAULT_MENU_ITEMS.DELETE,
];

export default menuItems;
