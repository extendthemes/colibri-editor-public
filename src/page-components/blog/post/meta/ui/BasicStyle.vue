<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Metadata"
      name="metadata">

      <h-color-picker
        :value="getStyle('background.color','',{styledComponent: ''})"
        label="Background color"
        @change="setStyleFromChild('background.color', $event,{styledComponent: ''})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'metaDataLinks'})"
        label="Link color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'metaDataLinks'})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'metaDataLinks',state:'hover'})"
        label="Link hover color"
        @change="setStyleFromChild('typography.color', $event,{styledComponent: 'metaDataLinks',state:'hover'})"/>
      <h-color-picker
        :value="getStyle('fill','',{styledComponent: 'icons'})"
        label="Icon color"
        @change="setStyleFromChild('fill', $event,{styledComponent: 'icons'})"/>
      <slider-with-unit
        :value="getStyle('width',{},{styledComponent: 'icons'})"
        :unit-options="postMetaConfig.dimensionsUnits"
        :min="postMetaConfig.iconSizeOptions.min"
        :max="postMetaConfig.iconSizeOptions.max"
        :step="postMetaConfig.iconSizeOptions.step"
        label="Icon size"
        @change="setStyleFromChild('height', $event,{styledComponent: 'icons'});
                 setStyleFromChild('width', $event,{styledComponent: 'icons'})"/>

      <slider-with-unit
        :value="getStyle('margin.right',{},{styledComponent: 'icons'})"
        :unit-options="postMetaConfig.dimensionsUnits"
        :min="postMetaConfig.iconSpaceOptions.min"
        :max="postMetaConfig.iconSpaceOptions.max"
        :step="postMetaConfig.iconSpaceOptions.step"
        label="Icon space"
        @change="setStyleFromChild('margin.right', $event,{styledComponent: 'icons'})"/>

      <typography
        :value="getStyle('typography', {},{styledComponent: 'metaDataLinks'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'metaDataLinks'})"/>

    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import postMetaConfig from '../config';
export default {
  name: 'ProductMetaBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { postMetaConfig, activeName_: 'metadata' };
  },
};
</script>
