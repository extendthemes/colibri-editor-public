<template>
  <div>
    <el-popover
      ref="frameOptions"
      :disabled="!getPropInMedia('enabledFrameOption')"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <frame-options-control/>
    </el-popover>
    <sidebar-layout-control label-spacing="none">
      <label slot="label">Frame Options</label>
      <el-switch
        ref="frameSwitch"
        slot="labelRight0"
        :value="getPropInMedia('enabledFrameOption')"
        @change="handleFrameToggle"/>
      <settings-button
        v-popover:frameOptions
        slot="labelRight1"
        :disabled="!getPropInMedia('enabledFrameOption')"/>
    </sidebar-layout-control>
  </div>
</template>
<script>
import FrameOptionsControl from '@/page-components/image/control/FrameOptionsControl';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';

export default {
  name: 'FrameOptions',
  components: { SettingsButton, SidebarLayoutControl, FrameOptionsControl },
  extends: BasicStyleBasePanel,
  methods: {
    handleFrameToggle($event) {
      this.setPropInMedia('enabledFrameOption', $event);
    },
  },
};
</script>
