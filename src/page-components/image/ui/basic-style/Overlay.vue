<template>
  <div>
    <el-popover
      ref="overlayPopover"
      placement="right-start"
      popper-class="sidebar-popover-container"
      title=""
      trigger="click"
      width="300">
      <background-overlay-control
        v-if="getOverlayValue('overlay.enabled', false)"
        :value="getOverlayValue('overlay', {})"
        @change="setStyleFromChild('background.overlay', $event, { media: 'desktop', styledComponent: 'overlay'})"/>
    </el-popover>
    <sidebar-layout-control label-spacing="none">
      <label slot="label">Image Overlay</label>
      <el-switch
        slot="labelRight0"
        :value="getOverlayValue('overlay.enabled', false)"
        @change="setStyle('background.overlay.enabled', $event, { media: 'desktop', styledComponent: 'overlay'})"/>
      <settings-button
        v-popover:overlayPopover
        slot="labelRight1"
        :disabled="!(getOverlayValue('overlay.enabled', false ))"/>
    </sidebar-layout-control>
  </div>
</template>
<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundOverlayControl from '@/components/sidebar/panels/style/background-control/BackgroundOverlayControl';
import SettingsButton from '@/components/controls/SettingsButton';
import Background from '@/common/node-structure/styles/background/background';
import _ from '@/common/utils/lodash';

let background = Background.default;

export default {
  name: 'Overlay',
  components: {
    SettingsButton,
    BackgroundOverlayControl,
    SidebarLayoutControl,
  },
  extends: BasicStyleBasePanel,
  computed: {
    overlayData() {
      let overlayData = this.getStyle(
        'background',
        {},
        { media: 'desktop', styledComponent: 'overlay' },
      );
      return _.merge({}, background, overlayData);
    },
  },
  methods: {
    getOverlayValue(path, defaultValue) {
      return _.get(this.overlayData, path, defaultValue);
    },
  },
};
</script>
