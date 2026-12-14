<template>
  <div>
    <el-popover
      ref="stickyPopover"
      placement="right-start"
      title=""
      width="350"
      trigger="click"
      popper-class="sidebar-popover-container">
      <sticky-settings-popover
        :panels-data="panelsData"/>
    </el-popover>
    <sidebar-layout-control>
      <label slot="label">Stick on scroll</label>
      <el-switch
        ref="stickySwitch"
        slot="labelRight0"
        :value="getProp(`sticky`)"
        @change="onChange"/>
      <settings-button
        v-popover:stickyPopover
        slot="labelRight1"
        :disabled="!getProp('sticky')"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';
import StickySettingsPopover from '@/page-components/navigation/controls/navigation-layouts/StickySettingsPopover';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import OptionsButton from '@/components/controls/OptionsButton';
import ProMixin from '@/common/mixins/pro-mixin';
export default {
  name: 'StickySettings',
  components: {
    OptionsButton,
    StickySettingsPopover,
    SettingsButton,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [ProMixin],
  methods: {
    onChange($event) {
      this.setProp(`sticky`, $event);
    },
  },
};
</script>
