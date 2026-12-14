<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Icons"
        name="icons">

        <sidebar-layout-control 
          label-spacing="large">
          <label slot="label">Color</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('colorType')"
            :items="socialIconsConfig.colorTypeOptions"
            @change="setProp('colorType', $event)"/>
        </sidebar-layout-control>

        <h-color-picker
          v-if="getProp('colorType')==='custom'"
          :value="getStyle('fill', '', { styledComponent: 'icon-content' })"
          label="Icon Color"
          @change="setStyleFromChild('fill', $event, { styledComponent: 'icon-content' })"/>

        <h-color-picker
          :value="getStyle('backgroundColor', '', { styledComponent: 'icon' })"
          :layout-config="{useSeparator:true}"
          label="Icon Background"
          @change="setStyleFromChild('backgroundColor', $event, { styledComponent: 'icon' })"/>

        <slider-with-unit
          :value="getStyle('width', {}, { styledComponent: 'icon-content' })"
          :unit-options="socialIconsConfig.dimensionsUnits"
          :min="socialIconsConfig.sizeConfig.min"
          :max="socialIconsConfig.sizeConfig.max"
          :step="socialIconsConfig.sizeConfig.step"
          :show-slider="activeName === 'icons'"
          label="Size"
          value-can-be-empty
          @change="setStyleFromChild('width', $event, { styledComponent: 'icon-content' });setStyleFromChild('height', $event, { styledComponent: 'icon-content' })"/>

        <slider-with-unit
          :value="getStyle('margin.right', {}, { styledComponent: 'icon' })"
          :unit-options="socialIconsConfig.dimensionsUnits"
          :min="socialIconsConfig.spaceIconOptions.min"
          :max="socialIconsConfig.spaceIconOptions.max"
          :step="socialIconsConfig.spaceIconOptions.step"
          :show-slider="activeName === 'icons'"
          label="Spacing"
          value-can-be-empty
          @change="setStyleFromChild('margin.right', $event, { styledComponent: 'icon' })"/>

        <slider-with-unit
          :value="getStyle('padding.right', {}, { styledComponent: 'icon' })"
          :unit-options="socialIconsConfig.dimensionsUnits"
          :min="socialIconsConfig.paddingIconOptions.min"
          :max="socialIconsConfig.paddingIconOptions.max"
          :step="socialIconsConfig.paddingIconOptions.step"
          :show-slider="activeName === 'icons'"
          :layout-config="{last: {controlSpacing: 'none'}}"
          label="Padding"
          value-can-be-empty
          @change="setStyleFromChild('padding.top', $event, { styledComponent: 'icon' });
                   setStyleFromChild('padding.left', $event, { styledComponent: 'icon' });
                   setStyleFromChild('padding.bottom', $event, { styledComponent: 'icon' });
                   setStyleFromChild('padding.right', $event, { styledComponent: 'icon' })"/>
      </el-collapse-item>
      <el-collapse-item
        v-show="getProp('colorType')==='custom'"
        title="Icon hover colors"
        name="iconHoverColors">

        <h-color-picker
          :value="getStyle('fill', '', { styledComponent: 'icon-content' ,state:'hover' })"
          label="Icon Color"
          @change="setStyleFromChild('fill', $event, { styledComponent: 'icon-content' ,state:'hover'})"/>

        <h-color-picker
          :value="getStyle('backgroundColor', '', { styledComponent: 'icon' ,state:'hover'})"
          :layout-config="{last:{labelSpacing:'none'}}"
          label="Icon Background"
          @change="setStyleFromChild('backgroundColor', $event, { styledComponent: 'icon',state:'hover' })"/>
      </el-collapse-item>
      <el-collapse-item
        title="Border"
        name="border">
        <border
          :value="getStyle('border', {}, { styledComponent: 'icon' })"
          :path-hover-color="'icon'"
          :hide-on-none="true"
          show-hover-color="true"
          @change="setStyleFromChild('border', $event, { styledComponent: 'icon' })"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import SelectControlOld from '@/components/controls/SelectOld';
import socialIconsConfig from '../index';
import SidesControl from '@/components/controls/SidesControl';
import Border from '@/components/sidebar/panels/style/Border';

export default {
  name: 'SocialIconsBasicStyleUi',
  components: {
    SliderWithUnit,
    SidebarLayoutControl,
    HColorPicker,
    SelectControlOld,
    SidesControl,
    Border,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      activeName_: 'icons',
      socialIconsConfig,
    };
  },
};
</script>
