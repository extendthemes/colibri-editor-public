import Vue from 'vue';
import _ from '@/common/utils/lodash';
import { isMenu } from '@/page-components/menu/index';
import { ELEMENTS } from '@/page-components/components-list';
import { menuItems } from '@/store/constants';

const state = {
  quill: {
    range: null,
    quill: null,
    showClean: false,
  },
  useAdvancedUi: true,
  simpleComponents: [
    ELEMENTS.IMAGE,
    ELEMENTS.TEXT,
    ELEMENTS.HEADING,
    ELEMENTS.LINK,
    ELEMENTS.BUTTON,
    ELEMENTS.ICON,
    ELEMENTS.VIDEO,
    ELEMENTS.ICON_LIST,
    ELEMENTS.PHOTO_GALLERY,
  ],
  expandMedias: false,
  dragging: false,
  showContextMenu: false,
  iconPickerOptions: false,
  showInsertElements: false,
  sectionMenuOptions: false,
  resizeTooltip: false,
  showInsertSections: false,
  showPresetsPanel: false,
  showAddPanel: false,
  userSectionsDialogData: {
    show: false,
    nodeId: null,
  },
  showWordpressPagesPanel: false,
  proItemClicked: {
    value: false,
    modified: Math.random(),
  },
  selectedStates: {},
  selectedStyles: {},
  selectedAncestors: {},
  _selectedStatesTrigger: false,
  selectedMedia: 'desktop',
  popupPanelsProperties: [
    'showWordpressPagesPanel',
    'showInsertElements',
    'showInsertSections',
    'showAddPanel',
    'showPresetsPanel',
  ],
  clipboard: {},

  wordpressMenus: [],

  themeLocationsMenus: [],
  sidebarMenu: {
    activeMenu: 'optionsMenu',
    menuOptions: {
      optionsMenu: {
        tab: 'content',
        section: 'background',

        modified: null,
      },
      typographyMenu: {
        openedCollapsible: '',
      },
    },
  },

  communicationByNode: {},
  wordpressData: {
    siteTitle: '',
    logoImage: undefined,
  },
  imgCropOptions: null,
};


const actionFct = name => {
  return ({ state, commit }, data) => {
    commit(name, data);
  };
};
const openPopupPanel = name => {
  return ({ state, commit }, data) => {
    commit('openPopupPanel', {
      panelName: name,
      value: data,
    });
  };
};
const actions = {
  showContextMenu: actionFct('showContextMenu'),
  showInsertElements: openPopupPanel('showInsertElements'),
  showInsertSections: openPopupPanel('showInsertSections'),
  showAddPanel: openPopupPanel('showAddPanel'),
  showWordpressPagesPanel: openPopupPanel('showWordpressPagesPanel'),
  showPresetsPanel: openPopupPanel('showPresetsPanel'),
  sectionMenuOptions: actionFct('sectionMenuOptions'),
  resizeTooltip: actionFct('resizeTooltip'),
  useAdvancedUi: actionFct('useAdvancedUi'),
  quill: actionFct('quill'),
  proItemClicked: actionFct('proItemClicked'),
  imgCropOptions: actionFct('imgCropOptions'),
  userSectionsDialogData: actionFct('userSectionsDialogData'),
  showColorPalettePanel: ({ commit }) => {
    commit('openSidebarMenuItem', {
      name: menuItems.colorPalettesMenu,
    });
  },
  showTypographyPanel: ({ commit }) => {
    commit('openSidebarMenuItem', {
      name: menuItems.typographyMenu,
    });
  },
  selectedMedia: ({ state, commit }, data) => {
    commit('selectedMedia', data);
  },

  setStateForComponent: ({ state, commit }, data) => {
    commit('setStateForComponent', data);
  },
  setAncestorForComponent: ({ state, commit }, data) => {
    commit('setAncestorForComponent', data);
  },

  setStyledComponentForComponent: ({ state, commit }, data) => {
    commit('setStyledComponentForComponent', data);
  },

  expandMedias: ({ state, commit }, data) => {
    commit('expandMedias', data);
  },

  openSidebarTypographyMenu: ({ state, commit }, data) => {
    commit('openSidebarTypographyMenu', data);
  },
  openSidebarOptionsMenu: ({ state, commit }, data) => {
    commit('openSidebarOptionsMenu', data);
  },
  openSidebarAddMenu: ({ state, commit }, data) => {
    commit('openSidebarAddMenu', data);
  },
  openSidebarMenuItem: ({ state, commit }, data) => {
    commit('openSidebarMenuItem', data);
  },

  iconPickerOptions: ({ state, commit }, data) => {
    commit('iconPickerOptions', data);
  },

  dragging: ({ state, commit }, data) => {
    commit('dragging', data);
  },
  storeWordpressMenus: ({ state, commit }, menus) => {
    commit('storeWordpressMenus', menus);
  },

  addWordpressMenu: ({ state, commit }, menu) => {
    commit('addWordpressMenu', menu);
  },
  deleteWordpressMenu: (
    { commit, dispatch, getters, rootGetters },
    menuName,
  ) => {
    let allMenus = _.cloneDeep(state.wordpressMenus);
    let allMenusModified = allMenus.filter(menu => menuName !== menu.name);

    let firstMenuId = _.get(allMenusModified, '[0].id', 0);
    let allNodesById = rootGetters['page/allNodesById'];
    let helper = Vue.$app.sidebar;
    let themeLocationsMenusById = getters['themeLocationsMenusById'];
    _.each(allNodesById, (node, id) => {
      if (isMenu(node.name)) {
        let themeLocationId = helper.getLocalProp(
          'wordpressThemeLocation.id',
          null,
          { nodeId: node.id },
        );
        let currentMenuId = themeLocationsMenusById[themeLocationId];
        let currentMenuData = allMenus.find(menu => menu.id == currentMenuId);
        let currentMenuName = _.get(currentMenuData, 'name');
        if (currentMenuName == menuName) {
          if (themeLocationId) {
            top.CP_Customizer.wpApi(
              `nav_menu_locations[${themeLocationId}]`,
            ).set(firstMenuId);
          }
        }
      }
    });

    commit('deleteWordpressMenu', allMenusModified);
  },
  wordpressMenuHasChanges: ({ commit }, { menuId }) => {
    commit('wordpressMenuHasChanges', { menuId });
  },
  setSidebarOptionsMenuTab: ({ commit }, { tab }) => {
    commit('setSidebarOptionsMenuTab', { tab });
  },

  setThemeLocationsMenus: ({ commit }, themeLocationsMenus) => {
    commit('setThemeLocationsMenus', themeLocationsMenus);
  },
  updateThemeLocationsMenus: ({ commit }, data) => {
    commit('updateThemeLocationsMenus', data);
  },

  updateCommunicationByNode: ({ commit }, data) => {
    commit('updateCommunicationByNode', data);
  },
  updateWordpressTitle: ({ commit }, title) => {
    commit('updateWordpressTitle', title);
  },
  updateWordpressLogo: ({ commit }, logo) => {
    commit('updateWordpressLogo', logo);
  },
};

const mutateFct = name => {
  return (state, data) => {
    state[name] = data;
  };
};

const mutations = {
  setStateForComponent: (state, data) => {
    let old = _.get(state.selectedStates, data.id, '');
    if (old != data.state) {
      let sel = _.merge({}, state.selectedStates, { [data.id]: data.state });
      Vue.set(state, 'selectedStates', sel);
    } else {
    }
  },
  setAncestorForComponent: (state, data) => {
    let sel = _.merge({}, state.selectedAncestors, {
      [data.id]: data.ancestor,
    });
    Vue.set(state, 'selectedAncestors', sel);
  },
  setStyledComponentForComponent: (state, data) => {
    let sel = _.merge({}, state.selectedStyles, { [data.id]: data.style });
    Vue.set(state, 'selectedStyles', sel);
  },

  dragging: (state, data) => {
    state.dragging = data;
  },
  sectionMenuOptions: mutateFct('sectionMenuOptions'),
  resizeTooltip: mutateFct('resizeTooltip'),
  showContextMenu: mutateFct('showContextMenu'),
  imgCropOptions: mutateFct('imgCropOptions'),
  userSectionsDialogData: mutateFct('userSectionsDialogData'),
  proItemClicked: (state, value) => {
    state.proItemClicked = {
      value,
      modified: Math.random(),
    };
  },
  openPopupPanel: (state, { panelName, value }) => {
    state.popupPanelsProperties.forEach(name => {
      if (value && name !== panelName) {
        state[name] = false;
      }
    });
    Vue.set(state, panelName, value);
  },
  selectedMedia: (state, data) => {
    state.selectedMedia = data;
  },

  expandMedias: (state, data) => {
    state.expandMedias = data;
  },

  iconPickerOptions: (state, data) => {
    state.iconPickerOptions = data;
  },

  openSidebarTypographyMenu: (store, data) => {
    let openedCollapsible = _.get(data, 'openedCollapsible', '');
    state.sidebarMenu.menuOptions.typographyMenu.initialOpenedCollapsible = openedCollapsible;
    state.sidebarMenu.activeMenu = menuItems.typographyMenu;
  },
  openSidebarOptionsMenu: (store, data) => {
    state.sidebarMenu.activeMenu = state.sidebarMenu.menuItems.optionsMenu;
  },
  openSidebarAddMenu: (store, data) => {
    state.sidebarMenu.activeMenu = menuItems.addMenu;
  },
  openSidebarMenuItem: (store, { name, options }) => {
    if (!Object.values(menuItems).includes(name)) {
      return;
    }

    state.sidebarMenu.activeMenu = name;
    let modifiedOptions = options;
    if (typeof options === 'object' && !_.isEmpty(options)) {
      modifiedOptions = {
        ...options,
        modified: new Date().getUTCMilliseconds(),
      };
    }
    state.sidebarMenu.menuOptions[name] = modifiedOptions;
    state.sidebarMenu = _.cloneDeep(state.sidebarMenu);
  },
  storeWordpressMenus: (state, menus) => {
    state.wordpressMenus = menus;
  },
  addWordpressMenu: (state, menu = {}) => {
    if (state.wordpressMenus.length === 0) {
      state.wordpressMenus.push(menu);
    } else {
      state.wordpressMenus.splice(state.wordpressMenus.length - 1, 0, menu);
    }
  },
  deleteWordpressMenu: (state, menus) => {
    state.wordpressMenus = menus;
  },

  wordpressMenuHasChanges: (state, { menuId }) => {
    state.wordpressMenus.forEach(menu => {
      if (menu.id == menuId) {
        menu.lastModified = Date.now();
      }
    });
  },
  setSidebarOptionsMenuTab: (state, { tab }) => {
    Vue.set(state, 'sidebarMenu.menuOptions.optionsMenu.tab', tab);
  },

  setThemeLocationsMenus: (state, setThemeLocationsMenus) => {
    state.themeLocationsMenus = setThemeLocationsMenus;
  },

  updateThemeLocationsMenus: (state, data) => {
    state.themeLocationsMenus.forEach(element => {
      if (element.themeLocationId == data.themeLocationId) {
        element.menuId = data.menuId;
      }
    });
  },
  updateCommunicationByNode: (state, data) => {
    let communicationByNode = _.cloneDeep(state.communicationByNode);
    let path = `[${data.id}]`;
    let changes = _.get(data, 'changes', {});
    let actualValue = _.get(communicationByNode, path, {});
    let mergedValue = _.merge({}, actualValue, changes);
    _.set(communicationByNode, path, mergedValue);
    Vue.set(state, 'communicationByNode', communicationByNode);
  },

  updateWordpressTitle: (state, title) => {
    state.wordpressData.siteTitle = title;
  },
  updateWordpressLogo: (state, logo) => {
    state.wordpressData.logoImage = logo;
  },

  useAdvancedUi: (state, value) => {
    state.useAdvancedUi = value;
  },
  quill: (state, value) => {
    state.quill = value;
  },
};

const getFct = name => {
  return state => {
    return state[name];
  };
};

const getters = {
  useAdvancedUi() {
    return state.useAdvancedUi;
  },
  quill() {
    return state.quill;
  },
  simpleComponents() {
    return state.simpleComponents;
  },
  selectedStates() {
    return state.selectedStates;
  },
  selectedAncestors() {
    return state.selectedAncestors;
  },

  sectionMenuOptions: getFct('sectionMenuOptions'),
  resizeTooltip: getFct('resizeTooltip'),
  showContextMenu: getFct('showContextMenu'),
  proItemClicked: getFct('proItemClicked'),
  imgCropOptions: getFct('imgCropOptions'),
  userSectionsDialogData: getFct('userSectionsDialogData'),
  showInsertElements() {
    return state.showInsertElements;
  },

  showInsertSections() {
    return state.showInsertSections;
  },

  showAddPanel() {
    return state.showAddPanel;
  },
  showWordpressPagesPanel() {
    return state.showWordpressPagesPanel;
  },
  showPresetsPanel() {
    return state.showPresetsPanel;
  },
  iconPickerOptions() {
    return state.iconPickerOptions;
  },

  selectedStyles() {
    return state.selectedStyles;
  },

  expandMedias() {
    return state.expandMedias;
  },

  selectedMedia() {
    return state.selectedMedia;
  },

  activeSidebarMenu: state => {
    return state.sidebarMenu.activeMenu;
  },
  sidebarMenuItems: state => {
    return menuItems;
  },
  sidebarMenuOptions: state => {
    return state.sidebarMenu.menuOptions;
  },
  styleTabActive: state => {
    return (
      _.get(state, 'sidebarMenu.activeMenu') === 'optionsMenu' &&
      _.get(state, 'sidebarMenu.menuOptions.optionsMenu.tab') === 'style'
    );
  },
  dragging() {
    return state.dragging;
  },
  optionsMenuActiveSection() {
    return _.get(state, 'sidebarMenu.menuOptions.optionsMenu.section');
  },
  wordpressMenus() {
    return state.wordpressMenus;
  },
  themeLocationsMenusById: state => {
    let result = {};
    state.themeLocationsMenus.forEach(data => {
      result[data.themeLocationId] = data.menuId;
    });

    return result;
  },
  communicationByNode: state => {
    return state.communicationByNode;
  },
  wordpressTitle() {
    return state.wordpressData.siteTitle;
  },
  wordpressLogo() {
    return state.wordpressData.logoImage;
  },
};

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters,
};
