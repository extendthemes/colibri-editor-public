<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Image"
        name="image">

        <slider-with-unit
          :value="getStyle('opacity',{}, {styledComponent: 'image'})"
          :min="configImage.opacityOptions.min"
          :max="configImage.opacityOptions.max"
          :step="configImage.opacityOptions.step"
          :label="'Opacity'"
          :layout-config="{useSeparator: true}"
          value-can-be-empty
          @change="setStyleFromChild('opacity', $event, {styledComponent: 'image'})"/>

        <box-shadow
          :value="getStyle('boxShadow', {}, {styledComponent: 'image'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
          :show-position="false"
          @change="setStyleFromChild('boxShadow', $event, {styledComponent: 'image'})"/>

        <border
          :show-border-radius="false"
          :value="getStyle('border', {},{styledComponent: 'image'})"
          @change="setStyleFromChild('border', $event,{styledComponent: 'image'});
                   setStyleFromChild('border', $event,{styledComponent: 'overlay'})"/>
        <border
          :show-type="false"
          :show-color="false"
          :show-control="false"
          :value="getStyle('border', {},{styledComponent: 'image'})"
          @change="setStyleFromChild('border', $event,{styledComponent: 'image'});
                   setStyleFromChild('border', $event,{styledComponent: 'overlay'});
                   setStyleFromChild('border', $event,{styledComponent: 'frameImage'})"/>

      </el-collapse-item>
      <el-collapse-item
        title="Caption"
        name="caption">

        <text-align-ui-wrapper
          :layout-config="{useSeparator: true}"
          :options="{styledComponent:'caption'}"/>


        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: 'caption'})"
          label="Text color"
          @change="setStyleFromChild('typography.color',$event, {styledComponent: 'caption'})"/>

        <typography
          :value="getStyle('typography', {}, {styledComponent: 'caption'})"
          :layout-config="{last: {labelSpacing: 'large'},useSeparator: true}"
          @change="setStyleFromChild('typography', $event, {styledComponent: 'caption'})"/>

        <slider-with-unit
          :value="getStyle('margin.top',{}, {styledComponent: 'caption'})"
          :min="configImage.marginTopOptions.min"
          :max="configImage.marginTopOptions.max"
          :step="configImage.marginTopOptions.step"
          :unit-options="configImage.dimensionsUnits"
          :label="'Space'"
          :layout-config="{last: {controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setStyleFromChild('margin.top', $event, {styledComponent: 'caption'})"/>

      </el-collapse-item>

      <el-collapse-item
        title="Effect options"
        name="effect-options">
        <sidebar-layout-control>
          <frame-options
            slot="control"
            :panels-data="panelsData"/>
        </sidebar-layout-control>
        <available-in-pro usource="image/overlay"/>
      </el-collapse-item>

    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import configImage from '../index';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import HColorPicker from '@/components/controls/ColorPicker';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import borderConfig from '@/common/node-structure/styles/border';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SelectControl from '@/components/controls/Select';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import Background from '@/common/node-structure/styles/background/background';
import _ from '@/common/utils/lodash';
import Border from '@/components/sidebar/panels/style/Border';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
import FrameOptions from './basic-style/FrameOptions';
import Overlay from '@/page-components/image/ui/basic-style/Overlay';

let background = Background.default;

export default {
  name: 'ImageBasicStyleUi',
  components: {
    Overlay,
    FrameOptions,
    AvailableInPro,
    TextAlignUiWrapper,
    SliderWithUnit,
    BoxShadow,
    HColorPicker,
    SelectControlOld,
    Typography,
    SidebarLayoutControl,
    SelectControl,
    Border,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      activeName_: 'image',
      configImage,
      borderConfig,
    };
  },
  computed: {
    val() {
      let val = _.merge({}, background, this.value);
      return val;
    },
  },
  methods: {
    setBorder($event) {
      this.setStyle('border.top.width', $event, { styledComponent: 'image' });
      this.setStyle('border.left.width', $event, { styledComponent: 'image' });
      this.setStyle('border.right.width', $event, { styledComponent: 'image' });
      this.setStyle('border.bottom.width', $event, {
        styledComponent: 'image',
      });
    },
    setBorderStyle($event) {
      this.setStyle('border.top.style', $event, { styledComponent: 'image' });
      this.setStyle('border.left.style', $event, { styledComponent: 'image' });
      this.setStyle('border.right.style', $event, { styledComponent: 'image' });
      this.setStyle('border.bottom.style', $event, {
        styledComponent: 'image',
      });
    },
    setBorderColor($event) {
      this.setStyleFromChild('border.top.color', $event, {
        styledComponent: 'image',
      });
      this.setStyleFromChild('border.left.color', $event, {
        styledComponent: 'image',
      });
      this.setStyleFromChild('border.right.color', $event, {
        styledComponent: 'image',
      });
      this.setStyleFromChild('border.bottom.color', $event, {
        styledComponent: 'image',
      });
    },
    setBorderRadius($event) {
      this.setStyle('border.top.radius.right', $event, {
        styledComponent: 'image',
      });
      this.setStyle('border.top.radius.left', $event, {
        styledComponent: 'image',
      });
      this.setStyle('border.bottom.radius.right', $event, {
        styledComponent: 'image',
      });
      this.setStyle('border.bottom.radius.left', $event, {
        styledComponent: 'image',
      });
    },
  },
};
</script>
