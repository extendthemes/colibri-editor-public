import { THEME_LOCATIONS } from '@/store/constants';
import _ from '@/common/utils/lodash';
import Vue from 'vue';

class InitiationComponent {
  constructor() {
    if (_.get(window, 'CP_Customizer.wpApi', false)) {
      this.wpApi = window.CP_Customizer.wpApi;
      this.init();
    }
  }

  get helper() {
    return Vue.$app.sidebar;
  }

  init() {
    try {
      this.loadWordpressMenus();
      this.addWordpressMenuListeners();
      this.initThemeLocationsMenus();
      this.initPublishHook();
    } catch (e) {
      console.error(e);
    }
  }

  initPublishHook() {
    let self = this;
    this.wpApi.state('saved').bind(function(isSaved) {
      if (isSaved) {
        self.loadWordpressMenus();
      }
    });
  }

  loadWordpressMenus() {
    let menuItems = [];

    this.helper.$service.rest.get('/colibri/v1/menus').done(data => {
      data.forEach(dataEntry => {
        menuItems.push({
          id: dataEntry.term_id,
          name: dataEntry.name,
          lastModified: Date.now(),
        });
      });

      let wordpressNoMenuId = 0;
      menuItems.push({
        id: wordpressNoMenuId,
        name: '— No menu defined —',
        lastModified: Date.now(),
      });

      this.helper.$store.dispatch('ui/storeWordpressMenus', menuItems);
    });
  }

  getMenuIdFromSettingId(settingId) {
    let idRegex = /\[(.+)\]/g;
    let match = idRegex.exec(settingId);
    if (!match || !match[1]) {
      return null;
    }

    return Number(match[1]);
  }

  addWordpressMenu(settingId) {
    let api = window.CP_Customizer.wpApi;
    let menuDataFunction = api(settingId);
    if (!menuDataFunction) {
      return;
    }
    let menuData = menuDataFunction();
    let menuName = menuData.name;

    let menuId = this.getMenuIdFromSettingId(settingId);
    let data = {
      id: menuId,
      name: menuName,
      lastModified: Date.now(),
    };
    this.helper.$store.dispatch('ui/addWordpressMenu', data);
  }

  deleteWordpressMenu(shouldKeep, settings) {
    if (shouldKeep) {
      return;
    }
    Vue.$mainStore.dispatch('ui/deleteWordpressMenu', _.get(settings, 'name'));
  }

  addWordpressMenuListeners() {
    let api = window.CP_Customizer.wpApi;
    let navMenuSettingPattern = /^nav_menu\[/;
    let newMenuItemSettingPatern = /^nav_menu_item\[/;
    let themeLocationChangePattern = /^nav_menu_locations\[/;
    let self = this;

    let wordpressInsertListener = function(setting) {
      let settingId = setting.id;

      if (navMenuSettingPattern.test(settingId)) {
        self.addWordpressMenu(settingId);
      }
      if (newMenuItemSettingPatern.test(settingId)) {
        self.menuItemAdded(setting);
      }

      if (themeLocationChangePattern.test(settingId)) {
        self.themeLocationChangesMenu(setting);
      }
    };
    let wordpressRemoveListener = function(setting) {
      let settingId = setting.id;

      if (navMenuSettingPattern.test(settingId)) {
        setting.bind(self.deleteWordpressMenu);
      }
      if (newMenuItemSettingPatern.test(settingId)) {
        setting.bind(self.menuItemDeleted);
      }
    };
    var handleWordpressMenuChanges = function(setting) {
      if (setting() === false) {
        wordpressRemoveListener(setting);
      } else {
        wordpressInsertListener(setting);
      }
    };
    api.bind('change', handleWordpressMenuChanges);
  }

  menuItemAdded(setting) {
    let menuId = _.get(setting(), 'nav_menu_term_id');
    this.helper.$store.dispatch('ui/wordpressMenuHasChanges', { menuId });
  }

  menuItemDeleted(shouldKeep, setting) {
    if (shouldKeep) {
      return;
    }
    let menuId = _.get(setting, 'nav_menu_term_id');
    Vue.$mainStore.dispatch('ui/wordpressMenuHasChanges', { menuId });
  }

  initThemeLocationsMenus() {
    let allThemeLocations = this.helper.$store.getters[
      `site/${THEME_LOCATIONS}`
    ];
    if (!Array.isArray(allThemeLocations)) {
      allThemeLocations = [];
    }
    let menusInLocations = [];
    allThemeLocations.forEach(themeLocation => {
      let themeLocationId = themeLocation.id;
      let menuId = top.wp.customize(`nav_menu_locations[${themeLocationId}]`)();
      let data = {
        themeLocationId,
        menuId,
      };
      menusInLocations.push(data);
    });

    this.helper.$store.dispatch('ui/setThemeLocationsMenus', menusInLocations);
  }

  themeLocationChangesMenu(setting) {
    let menuId = setting.get();
    let themeLocationRegex = /\[(.+)\]/;
    let themeLocationId = _.get(themeLocationRegex.exec(setting.id), '[1]');
    let data = {
      themeLocationId,
      menuId,
    };
    this.helper.$store.dispatch('ui/updateThemeLocationsMenus', data);
  }
}

export const menuInit = () => {
  new InitiationComponent();
};
