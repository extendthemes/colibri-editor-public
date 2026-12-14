import { Row } from '@/page-components/row/index';
import { findNodeGrid } from '@/common/utils';
import _ from '@/common/utils/lodash';
import { menuItems as panelsMenuItems } from '@/store/constants';
import { defaultElement as rowDefaultElement } from '@/page-components/row/data/defaults';
import SectionHelper from '@/page-components/section/data/section-helper';
import { defaultNodeStructure } from '@/common/node-structure';
import { shouldDisableUi } from '@/page-components/copyright/utils';

const HELPER = {
  menuOptions: {
    section: {
      styleTab: {
        tab: 'style',
        section: 'background',
      },
      contentTab: {
        tab: 'content',
        section: 'layoutStructure',
      },
    },
    row: {
      contentTab: {
        tab: 'content',
        section: 'layoutStructure',
      },
    },
  },
  getSidebarMenu(vNode) {
    let menuItems = vNode.$store.getters['ui/sidebarMenuItems'];
    return menuItems.optionsMenu;
  },
  select(vNode, id) {
    vNode.select(id);
  },
  getGridId(vNode) {
    let grids = [];
    let sectionId = _.get(vNode, 'model.id');
    findNodeGrid(HELPER.getNode(sectionId), grids);
    return _.get(grids, '[0].id');
  },
  getNode(sectionId) {
    return document.querySelector(`[v-previewId="${sectionId}"]`);
  },
  setSidebarState(vNode, { menu, options }) {
    vNode.$store.dispatch('ui/openSidebarMenuItem', {
      name: menu,
      options,
    });
  },
  getNodeModelById(vNode, nodeId) {
    let allNodes = vNode.$store.getters['page/allNodesById'];
    return _.get(allNodes, nodeId);
  },
  canDelete(vNode) {
    return !shouldDisableUi(vNode.model);
  },
  gridShowFunc(vNode) {
    let gridId = HELPER.getGridId(vNode);
    if (!gridId) {
      return false;
    }
    let equalWidth = vNode.getProp('layout.equalWidth', false, {
      nodeId: gridId,
    });
    if (equalWidth) {
      return true;
    }

    return false;
  },
  addSection(vNode) {
    let localProps = SectionHelper.getNewSectionLocalProps();
    vNode.$store.dispatch('page/ADD_NODE', {
      element: {
        name: 'hop-section',
        children: [rowDefaultElement],
        ...defaultNodeStructure({
          localProps,
        }),
      },
      parentId: vNode.model.parentId,
      after: vNode.model.id,
    });
  },
  getItemsPerRowSubmenu() {
    let itemsPerRow = Row.Ui.itemsPerRow;
    return itemsPerRow.map((item, index) => {
      return {
        id: `itemsPerRow${index}`,
        label: `${item.value} item${item.value > 1 ? 's' : ''}`,
        action: vNode => {
          let rowId = HELPER.getGridId(vNode);
          this.selectLayoutStructureCollapse(vNode, rowId);
          vNode.setPropInMedia('layout.itemsPerRow', item.value, {
            nodeId: rowId,
          });
        },
      };
    });
  },
  selectLayoutStructureCollapse(vNode, modelId) {
    let options = {
      tab: 'content',
      section: 'layoutStructure',
      modelId,
    };
    vNode.select(modelId);
    this.selectCollapseItem(vNode, options);
  },
  selectManageColumnsCollapse(vNode, modelId) {
    HELPER.select(vNode, modelId);
    let options = {
      tab: 'content',
      section: 'manageColumns',
      modelId,
    };
    this.selectCollapseItem(vNode, options);
  },
  selectBackgroundCollapse(vNode, modelId) {
    let options = {
      tab: 'style',
      section: 'background',
      modelId,
    };
    vNode.select(modelId);
    this.selectCollapseItem(vNode, options);
  },
  selectCollapseItem(vNode, options) {
    let optionsMenu = panelsMenuItems.optionsMenu;
    vNode.$store.dispatch('ui/openSidebarMenuItem', {
      name: optionsMenu,
      options,
    });
  },
};
export default HELPER;
