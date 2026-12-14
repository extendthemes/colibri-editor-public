import { defaultNodeStructure } from '@/common/node-structure';
import { PROPERTIES, MENU_COMPONENT_NAMES } from '../index';
import store from '@/store';
import { CREATE_THEME_LOCATION } from '@/store/constants';
import _ from '@/common/utils/lodash';
import { ELEMENTS } from '@/page-components/components-list';
import Vue from 'vue';
import {applyColumnWidth, getPercentageColumn} from "@/page-components/column/utils";

export const getOffscreenMenuData = function(nodeStructure = {}) {
  let LAYOUT_VALUES = PROPERTIES.PROPS.layout.VALUES;
  let typography = {
    color: 'white',
  };
  const baseSettings = {
    localProps: {
      _isOffcanvasMenu: true,
    },
    props: {
      layout: LAYOUT_VALUES.ACCORDION,
    },
    style: {
      descendants: {
        link: {
          typography,
        },
        'submenu-item-link': {
          typography,
        },
        iconOption: {
          typography,
        },
        subMenuIcon: {
          typography,
        },
      },
    },
  };

  const settings = _.merge({}, baseSettings, nodeStructure);
  return defaultNodeStructure(settings);
};

const headerFooterRowStyle = defaultNodeStructure({
  props: {
    layout: {
      equalWidth: false,
      horizontalGap: 0,
      verticalGap: 0,
      horizontalInnerGap: 0,
      verticalInnerGap: 0,
    },
  },
});

const headerFooterColumnsStyle = defaultNodeStructure({
  localStyle: {
    descendants: {
      outer: {
        columnWidth: {
          type: 'flexgrow',
          custom: { value: 100, unit: '%' },
        },
      },
    },
  },
  props: {
    layout: {
      horizontalInnerGap: 2,
      verticalInnerGap: 2,
    },
  },
});

export const getMenuChildren = function(mobileNodeStructure) {
  return [
    {
      name: 'hop-mobile-menu',
      children: [
        {
          name: 'hop-offscreen-panel',
          slots: {
            header: [
              {
                name: ELEMENTS.ROW,
                ...headerFooterRowStyle,
                children: [
                  {
                    name: ELEMENTS.COLUMN,
                    ...headerFooterColumnsStyle,
                    children: [
                      {
                        name: ELEMENTS.LOGO,
                      },
                    ],
                  },
                ],
              },
            ],

            footer: [
              {
                name: ELEMENTS.ROW,
                ...headerFooterRowStyle,
                children: [
                  {
                    name: ELEMENTS.COLUMN,
                    ...headerFooterColumnsStyle,
                    children: [
                      {
                        name: ELEMENTS.TEXT,
                        props: {
                          content: `<p>&copy; ${new Date().getFullYear()}</p>`,
                        },
                      },
                    ],
                  },
                ],
              },
            ],
          },
          children: [
            {
              name: MENU_COMPONENT_NAMES.ACCORDION,
              ...getOffscreenMenuData(mobileNodeStructure),
            },
          ],
        },
      ],
    },
  ];
};

function setMenuInThemeLocation(themeLocationId) {
  let wordpressMenus = store.getters['ui/wordpressMenus'];
  let firstWordpressMenuId = _.get(wordpressMenus, '[0].id', null);
  if (firstWordpressMenuId) {
    top.CP_Customizer.wpApi(`nav_menu_locations[${themeLocationId}]`).set(
      firstWordpressMenuId,
    );
    top.CP_Customizer.requestChangesetUpdate();
  }
}

function ifOffCanvasMenu(parentId) {
  let allNodesById = store.getters['page/allNodesById'];
  let offscreenPanel = allNodesById[parentId];
  if (offscreenPanel.name === 'hop-offscreen-panel') {
    return true;
  }

  return false;
}
export const getVerticalMenu = ({ parentId }) => {
  return getMenuElement({ parentId, menuName: MENU_COMPONENT_NAMES.VERTICAL });
};
export const getHorizontalMenu = ({ parentId }) => {
  return getMenuElement({
    parentId,
    menuName: MENU_COMPONENT_NAMES.HORIZONTAL,
  });
};
export const getAccordionMenu = ({ parentId }) => {
  return getMenuElement({ parentId, menuName: MENU_COMPONENT_NAMES.ACCORDION });
};
const createMenuElement = (
  themeLocation,
  menuName,
  nodeStructure = {},
  mobileNodeStructure = {},
) => {
  setMenuInThemeLocation(themeLocation.id);

  let menuElement = {
    name: menuName,
    children: getMenuChildren(mobileNodeStructure),
    ...defaultNodeStructure(
      _.merge({}, nodeStructure, {
        localProps: {
          wordpressThemeLocation: themeLocation,
        },
      }),
    ),
  };

  return menuElement;
};
export const getNavigationMenu = (themeLocation, nodeStructure) => {
  let menuName = MENU_COMPONENT_NAMES.HORIZONTAL;
  let menuElement = createMenuElement(themeLocation, menuName, nodeStructure);
  return menuElement;
};

export const getMenuElement = ({ parentId, menuName }) => {
  let promise = new Promise(resolve => {
    if (!parentId) {
      return;
    }
    let nodeStructure = {};
    let mobileNodeStructure = {};
    let allNodesById = store.getters['page/allNodesById'];
    let parent = allNodesById[parentId];
    let parentType = parent.type;
    const menuInFooter = parentType === 'footer';
    if (menuInFooter) {
      const hideSubmenuSettings = {
        localProps: {
          hideSubmenu: true,
        },
      };
      nodeStructure = _.merge({}, nodeStructure, hideSubmenuSettings);
      mobileNodeStructure = _.merge(
        {},
        mobileNodeStructure,
        hideSubmenuSettings,
      );
    }
    if (ifOffCanvasMenu(parentId)) {
      let menuElement = {
        name: menuName,
        ...getOffscreenMenuData(mobileNodeStructure),
      };

      resolve(menuElement);
      return;
    }

    store
      .dispatch(`site/${CREATE_THEME_LOCATION}`, { category: parentType })
      .then(themeLocation => {
        let menuElement = createMenuElement(
          themeLocation,
          menuName,
          nodeStructure,
          mobileNodeStructure,
        );

        resolve(menuElement);
      });
  });
  return promise;
};

export const onImport = menuType => {
  return (node, rules, { parentId } = {}) => {
    if (!parentId) {
      return;
    }
    let parent = _.get(Vue.$mainStore.getters['page/allNodesById'], parentId);
    if (parent.type !== 'footer') {
      return;
    }
    let rule = rules.find(rule => rule.type === menuType);
    _.set(
      rule,
      ['props', 'showOffscreenMenuOn'],
      PROPERTIES.PROPS.showOffscreenMenuOn.VALUES.NONE,
    );
  };
};
