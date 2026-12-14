<template>
  <div id="colibri-overlays">
    <div id="colibri-overlays-templates">
      <div class="column-menu">
        <column-menu/>
      </div>
      <div class="row-menu">
        <row-menu/>
      </div>
      <div
        class="loop-settings-menu"
        data-type="top-settings-menu">
        <loop-settings-menu/>
      </div>
      <div class="top-settings-menu">
        <top-settings-menu/>
      </div>
      <div class="basic-top-settings-menu">
        <basic-top-settings-menu/>
      </div>
      <div class="settings-menu">
        <settings-menu />
      </div>
      <div class="section-menu">
        <section-menu/>
      </div>
    </div>
    <div id="colibri-overlays-holder"/>
  </div>
</template>

<script>
import ColumnMenu from '@/page-components/column/ui/ColumnMenu';
import RowMenu from '@/page-components/row/ui/RowMenu';
import TopSettingsMenu from '@/page-components/base/ui/settings-menu/TopSettingsMenu';
import BasicTopSettingsMenu from '@/page-components/base/ui/settings-menu/BasicTopSettingsMenu';
import SettingsMenu from '@/page-components/base/ui/settings-menu/SettingsMenu';
import SectionMenu from '@/page-components/base/ui/settings-menu/SectionMenu';
import LoopSettingsMenu from '@/page-components/blog/loop/ui/LoopSettingsMenu';
export default {
  name: 'OverlaysHolder',
  components: {
    LoopSettingsMenu,
    SectionMenu,
    SettingsMenu,
    TopSettingsMenu,
    RowMenu,
    ColumnMenu,
    BasicTopSettingsMenu,
  },
};
</script>

<style lang="scss">
.el-menu--popup-submenu {
  position: absolute;
  padding: 0;
  display: none;
  right: calc(100%);
  top: 0;
}

li.el-menu-item.el-menu-submenu {
  &:hover {
    .el-menu--popup-submenu {
      display: block;
    }
  }
}

#colibri-overlays-holder {
  display: none;
}

.h-ui-iframe-focused {
  #colibri-overlays-holder {
    display: block;
  }
}

#colibri-overlays-templates {
  display: none;
}
</style>
