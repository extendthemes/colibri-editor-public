<template>
  <div>
    <el-collapse
      v-model="activeCollapseItem"
      :accordion="true">
      <el-collapse-item
        :name="COLLAPSE_ITEMS.MAIN_MENU"
        title="Main Menu Button Options">
        <main-menu
          :panels-data="panelsData"
          :show-slider="activeCollapseItem === COLLAPSE_ITEMS.MAIN_MENU"
          :hide-elements="getHideSettings('mainMenu')"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="!elementIsHidden('hoverEffect.all')"
        :name="COLLAPSE_ITEMS.HOVER_EFFECT"
        title="Main Menu Button Effect">
        <hover-effect
          :panels-data="panelsData"
          :show-slider="activeCollapseItem === COLLAPSE_ITEMS.HOVER_EFFECT"/>
      </el-collapse-item>
      <el-collapse-item
        :name="COLLAPSE_ITEMS.SUB_MENU"
        title="Submenu Button Options">
        <submenu
          :panels-data="panelsData"
          :show-slider="activeCollapseItem === COLLAPSE_ITEMS.SUB_MENU"
          :hide-elements="getHideSettings('subMenu')"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="!isMobileMenu"
        :name="COLLAPSE_ITEMS.HAMBURGER_BUTTON"
        title="Mobile Menu Options">
        <hamburger-button :panels-data="panelsData"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import ResetButton from '@/components/controls/ResetButton';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';
import TypographyButtonOnly from '@/components/sidebar/panels/style/TypographyPopup';
import MainMenu from '@/page-components/menu/ui/basic-style/MainMenu';
import HoverEffect from '@/page-components/menu/ui/basic-style/HoverEffect';
import Submenu from '@/page-components/menu/ui/basic-style/Submenu';
import HamburgerButton from '@/page-components/menu/ui/basic-style/HamburgerButton';
import _ from '@/common/utils/lodash';
import { getPreviewBody, getPreviewjQuery } from '@/common/utils/dom';


const COLLAPSE_ITEMS = {
  HOVER_EFFECT: 'hover-effect',
  MAIN_MENU: 'main-menu',
  SUB_MENU: 'submenu',
  HAMBURGER_BUTTON: 'hamburger-button',
};

export default {
  name: 'MenuBasicStyle',
  components: {
    HamburgerButton,
    Submenu,
    HoverEffect,
    MainMenu,
    SliderWithUnit,
    ResetButton,
    HColorPicker,
    SidebarLayoutControl,
    SelectControlOld,
    ColorGradient,
    TypographyButtonOnly,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      COLLAPSE_ITEMS,
      activeCollapseItem: COLLAPSE_ITEMS.MAIN_MENU,
    };
  },
  computed: {
    hideControls() {
      return _.get(this.$options, 'hideElements', {});
    },
    isMobileMenu() {
      return this.getLocalProp('_isOffcanvasMenu');
    },
  },
  watch: {
    activeCollapseItem(newItem, oldItem) {
      if (oldItem !== newItem) {
        this.state = '';
        if (newItem === COLLAPSE_ITEMS.SUB_MENU) {
          this.showDropdownMenu();
        }
        if (oldItem === COLLAPSE_ITEMS.SUB_MENU) {
          this.hideDropdownMenu();
        }
      }
    },
  },
  methods: {
    getHideSettings(path) {
      return _.get(this.hideControls, path, {});
    },
    elementIsHidden(path) {
      return _.get(this.hideControls, path, false);
    },
    getFirstSubmenuItemParent(isAccordion) {
      let modelId = this.model.id;
      let componentSelector = `[v-previewid="${modelId}"]`;
      let iframeBody = getPreviewBody();
      let menuElement = iframeBody.querySelector(componentSelector);
      let firstSubmenuItemParentSelector = `.colibri-menu > li.menu-item-has-children`;
      if (isAccordion) {
        firstSubmenuItemParentSelector = `${firstSubmenuItemParentSelector} > a`;
      }
      let firstSubmenuItemParent = menuElement.querySelector(
        firstSubmenuItemParentSelector,
      );

      return firstSubmenuItemParent;
    },
    getMenuViewModel(isAccordion) {
      let modelId = this.model.id;
      let componentSelector = `[v-previewid="${modelId}"]`;
      let iframeBody = getPreviewBody();
      let menuElement = iframeBody.querySelector(componentSelector);

      if (isAccordion) {
        return getPreviewjQuery(menuElement)
          .data('fn.colibri.accordionMenu');
      } else {
        return getPreviewjQuery(menuElement)
          .data('fn.colibri.dropdownMenu');
      }
    },
    showDropdownMenu() {
      let firstSubmenuItemParent;
      let menuName = this.model.name;
      let viewModel = this.getMenuViewModel(menuName === 'hop-accordion-menu');
      let isAccordion;
      switch (menuName) {
        case 'hop-accordion-menu':
          isAccordion = true;
          firstSubmenuItemParent = this.getFirstSubmenuItemParent(isAccordion);
          viewModel.openDropDown(firstSubmenuItemParent);
          break;
        default:
          firstSubmenuItemParent = this.getFirstSubmenuItemParent();
          if (firstSubmenuItemParent) {
            firstSubmenuItemParent.classList.add('hover');
          }
          break;
      }
    },
    hideDropdownMenu() {
      let firstSubmenuItemParent;
      let menuName = this.model.name;
      let viewModel = this.getMenuViewModel(menuName === 'hop-accordion-menu');
      let isAccordion;
      switch (menuName) {
        case 'hop-accordion-menu':
          isAccordion = true;
          firstSubmenuItemParent = this.getFirstSubmenuItemParent(isAccordion);
          viewModel.closeDropDown(firstSubmenuItemParent);
          break;
        default:
          firstSubmenuItemParent = this.getFirstSubmenuItemParent();
          if (firstSubmenuItemParent) {
            firstSubmenuItemParent.classList.remove('hover');
          }
          break;
      }
    },
  },
};
</script>
