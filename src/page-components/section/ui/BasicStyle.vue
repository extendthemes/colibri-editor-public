<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Background"
        name="background">
        <background-control
          :value="getStyle('background', {})"
          v-bind="defaultBackgroundOptions()"
          @change="setStyleFromChild('background', $event)"/>
      </el-collapse-item>
      <el-collapse-item
        name="dividers"
        title="Dividers">
        <shape-dividers
          :separator-top="getStyle('separatorTop', {}, {media: 'desktop'})"
          :separator-bottom="getStyle('separatorBottom', {}, {media: 'desktop'})"
          :show-slider="activeName === 'dividers'"
          @changeSeparatorTop="setStyleFromChild('separatorTop', $event, {media: 'desktop'})"
          @changeSeparatorBottom="setStyleFromChild('separatorBottom', $event, {media: 'desktop'})"/>
      </el-collapse-item>

    </el-collapse>
  </div>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import ShapeDividers from '@/components/sidebar/panels/style/ShapeDividers';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

import StyleWithGlobal from '@/components/sidebar/panels/common/mixins/style-with-global-defaults';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
import { ProLayoutElementsBackgroundMixin } from '@/common/mixins/pro-background';

export default {
  name: 'SectionBasicStyleUi',
  components: {
    AvailableInPro,
    BackgroundControl,
    SidebarLayoutControl,
    ShapeDividers,
    MediaSelector,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  mixins: [StyleWithGlobal, ProLayoutElementsBackgroundMixin],
  data() {
    return {
      activeName_: 'background',
    };
  }
};
</script>
<style>
</style>
