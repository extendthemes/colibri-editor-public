<template>
  <div>
    <el-popover
      ref="addButton"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <sidebar-layout-control control-spacing="medium">
        <label slot="label">Menu name</label>
        <el-input
          slot="control"
          v-model="menuName"
          @keyup.native.enter="handleAddWordpressMenu"/>
      </sidebar-layout-control>
      <sidebar-layout-control label-spacing="none">
        <label slot="label"/>
        <sidebar-add-button
          slot="labelRight"
          @click="handleAddWordpressMenu">Add menu</sidebar-add-button>
      </sidebar-layout-control>
    </el-popover>
    <sidebar-add-button
      v-popover:addButton
      ref="createMenuRef">Create menu</sidebar-add-button>
  </div>
</template>
<script>
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BasePanel from '@/components/sidebar/panels/BasePanel';
export default {
  name: 'AddWordpressMenuControl',
  components: {
    SidebarLayoutControl,
    SidebarAddButton,
  },
  extends: BasePanel,
  props: {
    themeLocationId: {
      type: [Number, String],
      default: -1,
      required: true,
    },
  },
  data() {
    return {
      menuName: '',
    };
  },
  methods: {
    handleAddWordpressMenu($event) {
      let newMenuId = top.CP_Customizer.menu.createAndAssignNewMenu(
        this.menuName,
        this.themeLocationId,
      );

      this.$refs.createMenuRef.$el.click();
      this.menuName = '';

      this.showMenuItems(newMenuId);
    },
    showMenuItems(menuId) {
      this.$wp.customizerFocusEntity(
        this.$store,
        'section',
        `nav_menu[${menuId}]`,
      ).catch(() => {
        top.jQuery('#accordion-panel-nav_menus >').click();
      });
    },
  },
};
</script>
