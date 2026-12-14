<template>
  <div>
    <el-popover
      ref="typography"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <typography-for-container :store-options ="storeOptions"/>
    </el-popover>
    <sidebar-layout-control
      :control-spacing="getLayoutData('last.controlSpacing')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :use-separator="getLayoutData('useSeparator')">
      <label slot="label">{{ label }}</label>

      <reset-button
        slot="labelRight1"
        @click="handleReset('')"/>

      <settings-button
        v-popover:typography
        slot="labelRight2"/>

    </sidebar-layout-control>
  </div>
</template>

<script>
import HButton from '../../../controls/Button';
import FontControl from './font/FontControl';
import ResetButton from '../../../controls/ResetButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import TypographyForContainer from '@/components/sidebar/panels/style/TypographyForContainer';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import SettingsButton from '@/components/controls/SettingsButton';
import RootCommunication from '@/common/mixins/communications/root-communication';

const DEFAULT_LAYOUT_CONFIG = {
  last: {
    labelSpacing: 'large',
    controlSpacing: 'none',
  },
};
export default {
  name: 'TypographyForContainerPopup',
  components: {
    SettingsButton,
    TypographyForContainer,
    HButton,
    ResetButton,
    FontControl,
    SidebarLayoutControl,
  },
  mixins: [SidebarLayoutMixin, RootCommunication],
  props: {
    label: {
      type: String,
      default: 'Typography',
    },
    layoutConfig: {
      type: Object,
      default() {
        return DEFAULT_LAYOUT_CONFIG;
      },
    },
    storeOptions: {
      type: Object,
      default() {
        return {};
      },
    },
  },
};
</script>
