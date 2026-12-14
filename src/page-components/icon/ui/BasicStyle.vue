<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Icon"
        name="icon">

        <h-color-picker
          :value="getStyle('fill','', {styledComponent: 'icon'})"
          label="Icon color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon'})"/>


        <h-color-picker
          :value="getStyle('fill','', { styledComponent: 'icon',state:'hover'})"
          :layout-config="{useSeparator:true}"
          label="Icon hover color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon',state:'hover'})"/>

        <slider-with-unit
          :value="getStyle('width',{},{styledComponent: 'icon'})"
          :min="sizeConfig.min"
          :max="sizeConfig.max"
          :step="sizeConfig.step"
          :unit-options="dimensionsUnits"
          :label="'Icon size (px)'"
          :show-slider="activeName === 'icon'"
          value-can-be-empty
          @change="setStyle('width', $event,{styledComponent: 'icon'});setStyle('height', $event,{styledComponent: 'icon'})"/>

        <slider-with-unit
          :value="getStyle('transform.rotate.2d',{},{styledComponent: 'icon'})"
          :min="iconConfig.degOption.min"
          :max="iconConfig.degOption.max"
          :step="iconConfig.degOption.step"
          :unit-options="iconConfig.degUnits"
          :label="'Icon rotate'"
          :show-slider="activeName === 'icon'"
          :layout-config="{last: {controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setStyle('transform.rotate.2d', $event,{styledComponent: 'icon'})"/>

      </el-collapse-item>


      <el-collapse-item
        title="Background and border"
        name="backgroundAndBorder">
        <slider-with-unit
          :value="getStyle('padding.top',{},{styledComponent: 'icon'})"
          :min="iconConfig.paddingOptions.min"
          :max="iconConfig.paddingOptions.max"
          :step="iconConfig.paddingOptions.step"
          :unit-options="dimensionsUnits"
          :label="'Spacing'"
          :show-slider="activeName === 'backgroundAndBorder'"
          :layout-config="{useSeparator:true}"
          value-can-be-empty
          @change="setPadding($event)"/>
        <border
          :value="getStyle('border', {} ,{styledComponent: 'icon'})"
          @change="setStyleFromChild('border', $event ,{styledComponent: 'icon'})"/>
        <available-in-pro msgid="pro.infobox.icon" usource="icon/style"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import IconPicker from '@/components/controls/IconPicker';
import SelectControl from '@/components/controls/Select';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import iconConfig from '@/page-components/icon/index';
import HColorPicker from '@/components/controls/ColorPicker';
import Slider from '@/components/controls/Slider';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';
import SelectControlOld from '@/components/controls/SelectOld';
import borderConfig from '@/common/node-structure/styles/border';
import Border from '@/components/sidebar/panels/style/Border';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'IconStyleUi',
  components: {
    AvailableInPro,
    SliderWithUnit,
    IconPicker,
    SelectControl,
    HColorPicker,
    Slider,
    LinkControl,
    MediaSelector,
    SidebarLayoutControl,
    ColorGradient,
    SelectControlOld,
    Border,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      iconConfig,
      dimensionsUnits: iconConfig.dimensionsUnits,
      defaultValue: iconConfig.defaultValue,
      sizeConfig: iconConfig.sizeConfig,
      activeName_: 'icon',
      borderConfig,
    };
  },
  methods: {
    setPadding($event) {
      this.setStyle('padding.top', $event, { styledComponent: 'icon' });
      this.setStyle('padding.left', $event, { styledComponent: 'icon' });
      this.setStyle('padding.right', $event, { styledComponent: 'icon' });
      this.setStyle('padding.bottom', $event, { styledComponent: 'icon' });
    },
    setBorder($event) {
      this.setStyle('border.top.width', $event, { styledComponent: 'icon' });
      this.setStyle('border.left.width', $event, { styledComponent: 'icon' });
      this.setStyle('border.right.width', $event, { styledComponent: 'icon' });
      this.setStyle('border.bottom.width', $event, {
        styledComponent: 'icon',
      });
    },
    setBorderStyle($event) {
      this.setStyle('border.top.style', $event, { styledComponent: 'icon' });
      this.setStyle('border.left.style', $event, { styledComponent: 'icon' });
      this.setStyle('border.right.style', $event, { styledComponent: 'icon' });
      this.setStyle('border.bottom.style', $event, {
        styledComponent: 'icon',
      });
    },
    setBorderColor($event) {
      this.setStyleFromChild('border.top.color', $event, {
        styledComponent: 'icon',
      });
      this.setStyleFromChild('border.left.color', $event, {
        styledComponent: 'icon',
      });
      this.setStyleFromChild('border.right.color', $event, {
        styledComponent: 'icon',
      });
      this.setStyleFromChild('border.bottom.color', $event, {
        styledComponent: 'icon',
      });
    },
    setBorderRadius($event) {
      this.setStyle('border.top.radius.right', $event, {
        styledComponent: 'icon',
      });
      this.setStyle('border.top.radius.left', $event, {
        styledComponent: 'icon',
      });
      this.setStyle('border.bottom.radius.right', $event, {
        styledComponent: 'icon',
      });
      this.setStyle('border.bottom.radius.left', $event, {
        styledComponent: 'icon',
      });
    },
  },
};
</script>

<style scoped>
</style>
