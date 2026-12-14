import Vue from 'vue';
import _ from '@/common/utils/lodash';
import { getComponentData } from '@/page-components/base/register/components';
import { getComponentClass } from '@/page-components/base/register/resolved-components';

import store from '@/store';
import { getNodeSiblingId } from '@/store/utils';
import HELPER from '@/page-components/section/data/settings/menu-items/helper';
import { shouldDisableUi } from '@/page-components/copyright/utils';
export const STYLE_TAB_ITEMS = {
  background: 'background',
  shapeDividers: 'shapeDividers',
  spacing: 'spacing',
  border: 'border',
  boxShadow: 'boxShadow',
  transform: 'transform',
  textShadow: 'textShadow',
  typography: 'typography',
  typographyForContainer: 'typographyForContainer',
  typographyForText: 'typographyForText',
  hoverControl: 'hoverControl',
};
export const COMPONENT_STYLE_REFS_GETTERS = {
  WITH_CHILDREN: {
    getComponentStyleRefs(model) {
      let styles = [
        {
          path: '',
          styleRef: model.styleRef,
        },
      ];
      _.each(model.children, (child, index) => {
        styles.push({
          path: `children[${index}]`,
          styleRef: child.styleRef,
        });
      });

      return styles;
    },
  },
};
const proDisabled = vNode => {
  let value = false;
  value = true;
  return value;
};
const PRO_ONLY_MENU_ITEM = {
  id: 'proOnly',
  pro: true,
  action: () => {},
};

export let DEFAULT_MENU_ITEMS = {
  EDIT: {
    id: 'edit',
    icon: 'font-awesome/pencil-alt',
    action: vNode => {
      vNode.select();
    },
    label: vNode => {
      let componentName = _.get(vNode, 'model.name');
      let componentLabel = getComponentData(componentName, 'element.label');
      if (
        typeof componentLabel !== 'string' &&
        !(componentLabel instanceof String)
      ) {
        componentLabel = '';
      }
      return `Edit ${componentLabel.toLowerCase()}`;
    },
  },
  DUPLICATE: {
    id: 'duplicate',
    icon: 'font-awesome/clone',
    disabled: proDisabled,
    pro: true,
    action: vNode => {
    },
    label: 'Duplicate',
  },
  COPY_STYLE: PRO_ONLY_MENU_ITEM,
  PASTE_STYLE: PRO_ONLY_MENU_ITEM,
  DELETE: {
    id: 'delete',
    icon: 'font-awesome/minus',
    divided: true,
    show: vNode => {
      if (shouldDisableUi(vNode.model)) {
        return false;
      }
      return true;
    },
    action: vNode => {
      vNode.delete();
    },
    label: 'Delete',
  },
};
DEFAULT_MENU_ITEMS = {
  ...DEFAULT_MENU_ITEMS,
  DELETE_SELECT_SIBLING: _.merge({}, DEFAULT_MENU_ITEMS.DELETE, {
    action: vNode => {
      let byId = store.getters['page/allNodesById'];
      let itemId = vNode.model.id;
      let selectedNodeId = store.getters['page/selectedNodeId'];
      if (itemId !== selectedNodeId) {
        vNode.delete();
      } else {
        let parentModel = byId[vNode.model.parentId];
        let children = _.get(parentModel, 'children');
        let siblingId = getNodeSiblingId(children, vNode.model);
        vNode.delete();
        vNode.select(siblingId);
      }
    },
  }),
};
const MAIN_ITEMS = [DEFAULT_MENU_ITEMS.EDIT, DEFAULT_MENU_ITEMS.DELETE];
const MENU_ITEMS = [
  DEFAULT_MENU_ITEMS.EDIT,
  DEFAULT_MENU_ITEMS.DUPLICATE,
  DEFAULT_MENU_ITEMS.COPY_STYLE,
  DEFAULT_MENU_ITEMS.PASTE_STYLE,
  DEFAULT_MENU_ITEMS.DELETE,
];

const ComponentMenuItemsConfig = {
  BASIC_MENU_ITEMS: [
    DEFAULT_MENU_ITEMS.EDIT,
    DEFAULT_MENU_ITEMS.COPY_STYLE,
    DEFAULT_MENU_ITEMS.PASTE_STYLE,
    DEFAULT_MENU_ITEMS.DELETE,
  ],
  MENU_ITEMS,
};


export const ComponentDefaultSettings = {
  states: ['hover'],
  isLayout: false,
  isRowBased: false,
  presets: false,
  props: {},
  background: {
    types: ['none', 'image', 'gradient'],
    unsetColorOnEmpty: true,
    image: {
      forceBackgroundLayer: false,
      showParallax: false,
      disableParallax: false,
      featuredImage: {
        show: false,
        disabled: false,
      },
    },
    showOverlayOptions: false,
    overlay: {
      disabled: false,
    },
  },

  hooks: {
  },
  contentProps: [],
  nodeStructure: {},
  getComponentStyleRefs(model) {
    return [
      {
        path: '',
        styleRef: model.styleRef,
      },
    ];
  },
  styledComponents: [
    {
      name: 'default',
      value: '',
      default: true,
      selector: false,
      states: [],
    },
  ],
  styleTabItems: [
    STYLE_TAB_ITEMS.background,
    STYLE_TAB_ITEMS.spacing,
    STYLE_TAB_ITEMS.border,
    STYLE_TAB_ITEMS.boxShadow,
    STYLE_TAB_ITEMS.transform,
    STYLE_TAB_ITEMS.textShadow,
    STYLE_TAB_ITEMS.hoverControl,
  ],
  menuItems: MENU_ITEMS,
  mainItems: MAIN_ITEMS,
  showMenu({ vNode }) {
    return !_.get(vNode, 'disabledUi', false);
  },
  ui: {
    menuComponent: 'SettingsMenu',
    dropGroups: [],
  },
  overlay: {
    selector: false,
  },
};

let cachedSettings = {};

function getNodeSettings({ name } = {}) {
  if (!name) {
    return { ...ComponentDefaultSettings };
  }
  if (cachedSettings[name]) {
    return cachedSettings[name];
  }
  let value = {};
  if (name) {
    let componentName = _.upperFirst(_.camelCase(name));
    let component = getComponentClass(componentName);
    value = _.get(component, 'settings', {});
  }
  let settings = _.mergeNoArrays({}, ComponentDefaultSettings, value);
  cachedSettings[name] = settings;
  return settings;
}
export { getNodeSettings, ComponentMenuItemsConfig };
