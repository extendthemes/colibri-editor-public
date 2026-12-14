import { DEFAULT_MENU_ITEMS } from '@/common/node-structure/settings';
import _ from '@/common/utils/lodash';
import AddColumnClass from '@/page-components/row/data/settings/menu-items/AddColumnClass';
import HELPER from './menu-items/helper';

const SECTION_ITEMS = {
  CHANGE_BACKGROUND: {
    id: 'changeBackground',
    label: 'Change background',
    action: vNode => {
      let sectionId = _.get(vNode, 'model.id');
      HELPER.selectBackgroundCollapse(vNode, sectionId);
    },
  },
  EDIT_LAYOUT: {
    id: 'editSectionLayout',
    label: 'Edit block layout',
    action: vNode => {
      let rowId = _.get(vNode, 'model.children[0].id');
      HELPER.selectLayoutStructureCollapse(vNode, rowId);
    },
  },
  ADD_LIST_ITEM: {
    id: 'addListItem',
    label: 'Add list item',
    show: HELPER.gridShowFunc,
    divided: true,
    action: vNode => {
      let gridId = HELPER.getGridId(vNode);
      if (!gridId) {
        return;
      }
      let rowModel = HELPER.getNodeModelById(vNode, gridId);
      if (!rowModel) {
        return;
      }
      let columns = _.get(rowModel, 'children', []);
      let firstColumn = _.get(columns, '[0]');

      vNode.duplicate(false, firstColumn, {}, columns.length);
      HELPER.selectLayoutStructureCollapse(vNode, gridId);
    },
  },
  ITEMS_PER_ROW: {
    id: 'itemsPerRow',
    label: 'Items per row',
    show: HELPER.gridShowFunc,
    submenu: HELPER.getItemsPerRowSubmenu(),
    action: vNode => {},
  },
  REORDER_ITEMS: {
    id: 'reorderItems',
    label: 'Reorder items',
    show: HELPER.gridShowFunc,
    action: vNode => {
      let gridId = HELPER.getGridId(vNode);
      if (!gridId) {
        return;
      }
      HELPER.selectManageColumnsCollapse(vNode, gridId);
    },
  },
  ADD_SECTION: {
    id: 'addSection',
    label: 'Add block',
    icon: 'font-awesome/plus',
    action: HELPER.addSection,
    divided: true,
  },

  DUPLICATE: {
    ...DEFAULT_MENU_ITEMS.DUPLICATE,
    label: 'Duplicate block',
  },

  DELETE: {
    show: HELPER.canDelete,
    ...DEFAULT_MENU_ITEMS.DELETE,
    divided: false,
    label: 'Delete block',
  },
  SAVE_PRESET: {
    label: 'Save as reusable section',
    action: vNode => {
      vNode.$store.dispatch('ui/userSectionsDialogData', {
        show: true,
        model: vNode.model,
      });

    },
  },
};

const menuItems = [
  SECTION_ITEMS.CHANGE_BACKGROUND,
  SECTION_ITEMS.EDIT_LAYOUT,
  SECTION_ITEMS.ADD_LIST_ITEM,
  SECTION_ITEMS.ITEMS_PER_ROW,
  SECTION_ITEMS.REORDER_ITEMS,
  SECTION_ITEMS.ADD_SECTION,
  SECTION_ITEMS.DUPLICATE,
  SECTION_ITEMS.SAVE_PRESET,
  SECTION_ITEMS.DELETE,
];
export { SECTION_ITEMS };
export default menuItems;
