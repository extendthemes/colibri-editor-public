<template>
  <div>
    <el-popover
      ref="textShadowPopover"
      :disabled="!getValue('enabled')"
      placement="right-start"
      popper-class="sidebar-popover-container"
      title=""
      width="300"
      trigger="click"
      @show="onPopoverOpened">
      <text-shadow-control
        :value="val"
        :show-slider="showSlider"
        @change="setValue('',$event, true)"/>
    </el-popover>
    <sidebar-layout-control label-spacing="none">
      <label slot="label">Text shadow</label>
      <el-switch
        slot="labelRight0"
        :value="getValue('enabled')"
        @change="setValue('enabled', $event)"/>
      <settings-button
        v-popover:textShadowPopover
        slot="labelRight1"
        :disabled="!getValue('enabled')"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import HButton from '../../../controls/Button';
import TextShadowControl from './text-shadow/TextShadowControl';
import RootCommunication from '../../../../common/mixins/communications/root-communication';
import ResetButton from '../../../controls/ResetButton';
import TextShadow from '@/common/node-structure/styles/text-shadow';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';

export default {
  name: 'TextShadow',
  components: {
    HButton,
    ResetButton,
    TextShadowControl,
    SidebarLayoutControl,
      SettingsButton,
  },
  mixins: [RootCommunication],
  props: {
    value: {
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      showSlider: false,
    };
  },
  computed: {
    val() {
      return _.merge({}, TextShadow.default, this.value);
    },
  },
  methods: {
    onPopoverOpened() {
      this.showSlider = true;
    },
  },
};
</script>

<style scoped>
</style>
