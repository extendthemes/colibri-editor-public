<template>
  <div>
    <el-collapse
      v-if="!isOffcanvasMenu"
      :accordion="true"
      v-model="activeCollapsible">
      <el-collapse-item
        title="General options"
        name="generalOptions">
        <sidebar-layout-control>
          <label slot="label">Menu</label>
          <select-control-old
            slot="control"
            :items="menuItems"
            :value="wordpressMenu"
            @change="handleChangeMenu($event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control v-if="userHasMenus">
          <label slot="control"/>
          <sidebar-button
            slot="controlRight"
            @click="showMenuItems">
            Edit menu structure
          </sidebar-button>
        </sidebar-layout-control>



        <sidebar-layout-control
          v-if="!userHasMenus"
          label-spacing="large">
          <label slot="label"/>
          <add-wordpress-menu-control
            slot="labelRight"
            :theme-location-id="themeLocationId"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="showHorizontalAlign">
          <label slot="label">Button align</label>
          <select-control
            slot="control"
            :value="getStyle('justifyContent', '', {styledComponent: 'innerMenu'})"
            :items="STYLE_CONFIG.horizontalAlign.OPTIONS"
            options-type="svg"
            @change="setStyle('justifyContent', $event, {styledComponent: 'innerMenu'})"/>
        </sidebar-layout-control>
        <sidebar-layout-control label-spacing="none">
          <label slot="label">Show only first level</label>
          <el-switch
            slot="labelRight"
            :value="getLocalProp('hideSubmenu')"
            @change="setLocalProp('hideSubmenu', $event)"/>
        </sidebar-layout-control>
      </el-collapse-item>


      <el-collapse-item
        title="Offscreen (mobile) Menu Options"
        name="offscreenOptions">
        <sidebar-layout-control>
          <label slot="label">Show offscreen menu on</label>
          <select-control-old
            slot="control"
            :value="getProp('showOffscreenMenuOn')"
            :items="PROPS_CONFIG.showOffscreenMenuOn.OPTIONS"
            @change="setProp('showOffscreenMenuOn', $event)"/>
        </sidebar-layout-control>
        <available-in-pro usource="menu/content"/>
      </el-collapse-item>
    </el-collapse>


    <div v-if="isOffcanvasMenu">
      <el-collapse
        :accordion="true"
        v-model="activeCollapsibleOffCanvas">
        <el-collapse-item
          title="General options"
          name="generalOptions">
          <sidebar-layout-control>
            <label slot="label">Menu</label>
            <select-control-old
              slot="control"
              :disabled="true"
              :items="menuItems"
              :value="offcanvasWordpressMenu"
              @change="handleChangeMenu($event)"/>
          </sidebar-layout-control>

          <sidebar-layout-control v-if="userHasMenus">
            <label slot="control"/>
            <sidebar-button
              slot="controlRight"
              @click="showMenuItems">
              Edit menu structure
            </sidebar-button>
          </sidebar-layout-control>

          <sidebar-layout-control
            v-if="showHorizontalAlign">
            <label slot="label">Button align</label>
            <select-control
              slot="control"
              :value="getStyle('justifyContent', '', {styledComponent: 'innerMenu'})"
              :items="STYLE_CONFIG.horizontalAlign.OPTIONS"
              options-type="svg"
              @change="setStyle('justifyContent', $event, {styledComponent: 'innerMenu'})"/>
          </sidebar-layout-control>

          <sidebar-layout-control label-spacing="none">
            <label slot="label">Show only first level</label>
            <el-switch
              slot="labelRight"
              :value="getLocalProp('hideSubmenu')"
              @change="setLocalProp('hideSubmenu', $event)"/>
          </sidebar-layout-control>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>


<script>
import ImagePicker from '@/components/controls/MediaPicker';
import ContentBasePanel from '../../../components/sidebar/panels/ContentBasePanel';
import SelectControl from '@/components/controls/Select';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import ResetButton from '@/components/controls/ResetButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import MENU_CONFIG from '../index';
import _ from '@/common/utils/lodash';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import HButton from '@/components/controls/Button';
import MobileMenuUi from '@/page-components/menu/children/mobile-menu/ui/Content';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import AddWordpressMenuControl from '@/page-components/menu/ui/content/AddWordpressMenuControl';
import SelectionPresets from '@/components/sidebar/panels/presets/SelectionPresets';
import { isHorizontalMenu } from '@/page-components/menu/index';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';
import SidebarButton from '@/components/controls/SidebarButton';

const NO_MENU_SELECTED_ID = 0;

export default {
  name: 'Style',
  components: {
    SidebarButton,
    AvailableInPro,
    SelectionPresets,
    AddWordpressMenuControl,
    SidebarAddButton,
    MobileMenuUi,
    HButton,
    ResetButton,
    MediaSelector,
    SelectControl,
    ImagePicker,
    SidebarLayoutControl,
    SelectControlOld,
    HopShortcode,
  },
  extends: ContentBasePanel,
  mixins: [CustomModelPanelsData],
  data() {
    return {
      activeCollapsible: 'generalOptions',
      activeCollapsibleOffCanvas: 'generalOptions',
      activeCollapsPreset: '',
      PROPS_CONFIG: MENU_CONFIG.PROPERTIES.PROPS,
      STYLE_CONFIG: MENU_CONFIG.PROPERTIES.STYLE,
    };
  },
  computed: {
    userHasMenus() {
      return this.wordpressMenu !== NO_MENU_SELECTED_ID;
    },
    wordpressMenu() {
      let themeLocationsMenusById = this.$store.getters[
        'ui/themeLocationsMenusById'
      ];
      return _.get(themeLocationsMenusById, this.themeLocationId);
    },
    isOffcanvasMenu() {
      return this.getLocalProp('_isOffcanvasMenu');
    },
    themeLocation() {
      if (this.isOffcanvasMenu) {
        let mainMenuId = _.get(this.offcanvasMainMenu, 'id');
        return this.getLocalProp(
          'wordpressThemeLocation',
          {},
          { nodeId: mainMenuId },
        );
      }

      return this.getLocalProp('wordpressThemeLocation');
    },
    themeLocationId() {
      return _.get(this.themeLocation, 'id');
    },
    mobileMenuModel() {
      let children = this.model.children;
      return _.get(children, '[0]');
    },
    mobileMenuId() {
      let children = this.model.children;
      return _.get(children, '[0].id');
    },
    showHorizontalAlign() {
      let componentName = _.get(this.model, 'name');
      return isHorizontalMenu(componentName);
    },
    menuItems() {
      let menus = this.$store.getters['ui/wordpressMenus'];
      return menus.map(menu => {
        return {
          label: menu.name,
          value: menu.id,
        };
      });
    },
    offcanvasMainMenu() {
      if (!this.isOffcanvasMenu) {
        return null;
      }

      let allNodesById = this.$store.getters['page/allNodesById'];
      let offScreenPanel = allNodesById[this.model.parentId];
      let mobileMenu = allNodesById[offScreenPanel.parentId];
      let mainMenu = allNodesById[mobileMenu.parentId];
      return mainMenu;
    },
    offcanvasWordpressMenu() {
      return this.wordpressMenu;
    },
  },
  methods: {
    handleChangeMenu(newValue) {
      CP_Customizer.wpApi(`nav_menu_locations[${this.themeLocationId}]`).set(
        newValue,
      );
    },
    showMenuItems() {
      this.$wp
        .customizerFocusEntity(
          this.$store,
          'section',
          `nav_menu[${this.wordpressMenu}]`,
        )
        .catch(() => {
          top.jQuery('#accordion-panel-nav_menus >').click();
        });
    },
    goToMobileMenu() {
      this.select(this.mobileMenuId);
    },
    addWooCart() {
      this.$service.rest.get('/colibri/v1/woocommerce/cart-url').done(data => {
        let url = data.url;
      });
    },
    removeWooCart() {},
  },
};
</script>

<style scoped>
.collapsePresets >>> div[role='tablist'] {
  margin: 0 !important;
}
</style>
