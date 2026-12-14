<template>
  <div>
    <sidebar-layout-control
      :use-separator="true"
      label-spacing="extraLarge">
      <label slot="label">Layout type</label>
      <select-with-icon
        slot="control"
        :value="normalCurrentLayout"
        :items="items"
        @change="handleLayoutChange($event)"/>
    </sidebar-layout-control>

    <sticky-settings
      :panels-data="panelsData"/>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import {
  CComponentNavigation,
  NavLayoutsEnum,
} from '@/page-components/navigation/config';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import SelectWithIcon from '@/components/controls/SelectWithIcon';
import StickySettings from '@/page-components/navigation/controls/navigation-layouts/StickySettings';
import {
  matchLayout,
  applyLayout,
} from '@/page-components/navigation/layout-helper';

export default {
  name: 'NavigationLayouts',
  components: {
    StickySettings,
    SelectWithIcon,
    SelectControlOld,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      layoutOptions: CComponentNavigation.NavLayoutsOptions,
    };
  },
  computed: {
    normalCurrentLayout() {
      return matchLayout(this.selection);
    },
    items() {
      let items = this.layoutOptions;
      if (this.normalCurrentLayout !== NavLayoutsEnum.CUSTOM) {
        items = items.filter(option => option.value !== NavLayoutsEnum.CUSTOM);
      }

      return items;
    },
    stickyData() {
      return {
        sticky: this.getProp('sticky'),
        animation: this.getProp('animation'),
        stickyStartAt: this.getProp('stickyStartAt'),
      };
    },
    stickyCurrentLayout() {
      return matchLayout(this.selection, true);
    },
    stickyLayoutOptions() {
      let result = CComponentNavigation.NavLayoutsStickyOptions;

      if (this.stickyCurrentLayout !== NavLayoutsEnum.CUSTOM) {
        return result.filter(item => {
          return item.value !== NavLayoutsEnum.CUSTOM;
        });
      }

      return result;
    },
  },
  methods: {
    handleLayoutChange(type) {
      if (type === CComponentNavigation.NavLayoutsEnum.CUSTOM) {
        return;
      }
      applyLayout.call(this, type, this.selection);
      this.updateStickyLayout(type);
    },
    updateStickyLayout(type) {
      switch (type) {
        case NavLayoutsEnum.LOGO_ABOVE_MENU:
          this.handleStickyLayoutChange(NavLayoutsEnum.LOGO_SPACING_MENU);
          break;
        case NavLayoutsEnum.LOGO_CUSTOM_MENU_BELLOW:
          this.handleStickyLayoutChange(NavLayoutsEnum.LOGO_MENU_CUSTOM);
          break;
        default:
          this.handleStickyLayoutChange(NavLayoutsEnum.SAME);
          break;
      }
    },
    handleStickyLayoutChange(type) {
      if (type === CComponentNavigation.NavLayoutsEnum.CUSTOM) {
        return;
      }

      applyLayout.call(this, type, this.selection, true);
    },
  },
};
</script>
