<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Background"
        name="background">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {})"
          v-bind="backgroundSettings"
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
import { ProLayoutElementsBackgroundMixin } from '@/common/mixins/pro-background';

export default {
  name: 'HeroBasicStyleUi',
  components: {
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
  },
  computed: {
    backgroundSettings() {
      return this.defaultBackgroundOptions({
        extraSettings: {
          image: {
            disableParallax: false,
          },
          overlay: { disabled: false },
        },
        freeTypes: this.getSetting('background.types'),
      });
    },
  },
};
</script>
