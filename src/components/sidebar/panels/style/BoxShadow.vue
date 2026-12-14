<template>
  <div>
    <el-popover
      ref="boxShadowPopover"
      :disabled="!getValue('enabled')"
      placement="right-start"
      popper-class="sidebar-popover-container"
      title=""
      width="600"
      trigger="click"
      @show="onPopoverOpened">
      <box-shadow-control
        ref="boxShadowControl"
        :value="getValue('layers[0]')"
        :show-position="showPosition"
        @change="setValue('layers[0]',$event, true)"/>
    </el-popover>
    <sidebar-layout-control
      :control-spacing="getLayoutData('last.controlSpacing')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :use-separator="getLayoutData('useSeparator')">
      <label slot="label">Box shadow</label>
      <reset-button
        v-show="getValue('enabled')"
        slot="labelRight0"
        @click="handleReset('')"/>
      <el-switch
        slot="labelRight1"
        :value="getValue('enabled')"
        class="switch-shadow"
        @change="setValue('enabled', $event)"/>
      <settings-button
        v-popover:boxShadowPopover
        slot="labelRight2"
        :disabled="!getValue('enabled')"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import HButton from '../../../controls/Button';
import BoxShadowControl from './box-shadow/BoxShadowControl';
import RootCommunication from '../../../../common/mixins/communications/root-communication';
import ResetButton from '../../../controls/ResetButton';
import BoxShadow from '@/common/node-structure/styles/box-shadow';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';

export default {
  name: 'BoxShadow',
  components: {
    HButton,
    BoxShadowControl,
    ResetButton,
    SidebarLayoutControl,
    SettingsButton,
  },
  mixins: [RootCommunication, SidebarLayoutMixin],
  props: {
    value: {
      default() {
        return {};
      },
    },
    showPosition: {
      type: Boolean,
      default: true,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  computed: {
    val() {
      return _.merge({}, BoxShadow.default, this.value);
    },
  },
  methods: {
    onPopoverOpened() {
      this.$refs.boxShadowControl.initState();
    },
  },
};
</script>

<style scoped>
.switch-shadow >>> input {
  display: none;
}
</style>
