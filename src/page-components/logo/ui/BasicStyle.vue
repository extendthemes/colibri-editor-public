<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Logo "
        name="logo">




        <h-color-picker
          v-if="currentLayoutHas('text')"
          :value="getStyle('typography.color','', {styledComponent: 'logo-text'})"
          label="Logo text color"
          @change="setStyleFromChild('typography.color', $event, {styledComponent: 'logo-text'})"/>


        <sidebar-layout-control
          v-if="currentLayoutHas('text')"
          control-spacing="large">
          <typography
            slot="control"
            :value="getStyle('typography', {}, {styledComponent: 'text'})"
            @change="setStyleFromChild('typography', $event, {styledComponent: 'text'})"/>
        </sidebar-layout-control>

        <slider-with-unit
          v-if="currentLayoutHas('text')"
          :value="getProp('spaceText')"
          :min="logoConfig.textDistanceOptions.min"
          :max="logoConfig.textDistanceOptions.max"
          :step="logoConfig.textDistanceOptions.step"
          :unit-options="logoConfig.dimensionsUnits"
          label="Text distance"
          value-can-be-empty
          label-spacing="large"
          @change="setProp('spaceText', $event);setStyleSpaceText(getProp('layoutType'), $event)"/>

        <padding
          :value="getStyle('padding', {})"
          @change="setStyleFromChild('padding', $event)"/>

        <horizontal-text-align
          :value="getPropInMedia('horizontalTextAlign', 'left', {styledComponent: ''})"
          :justify="false"
          label="Align"
          @change="setPropInMedia('horizontalTextAlign',$event.value)"/>
        <available-in-pro :include="['max height']" usource="logo/style"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import logoConfig from '../config';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Padding from '@/components/sidebar/panels/style/Padding';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import { LogoCommonMixin } from '@/page-components/logo/ui/common';
import { currentLayoutHas } from '@/page-components/logo/mixins';
import HorizontalTextAlign from '@/components/sidebar/panels/content/HorizontalTextAlign';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
export default {
  name: 'LogoBasicStyleUi',
  components: {
    AvailableInPro,
    HorizontalTextAlign,
    SliderWithUnit,
    SidebarLayoutControl,
    HColorPicker,
    Padding,
    Typography,
  },
  extends: BasicStyleBasePanel,
  mixins: [LogoCommonMixin, currentLayoutHas],
  data() {
    return {
      logoConfig,
      activeName_: 'logo',
    };
  },
};
</script>
