<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Line"
        name="line">
        <h-color-picker
          :value="getStyle('border.bottom.color', '', {styledComponent: 'line'})"
          label="Color"
          @change="setStyleFromChild('border.bottom.color', $event, {styledComponent: 'line'})"/>
        <sidebar-layout-control :use-separator="true">
          <label slot="label">Line type</label>
          <select-control-old
            slot="labelRight"
            :value="getStyle('border.bottom.style', '', {styledComponent: 'line'})"
            :items="divider.borderStyles"
            @change="setStyle('border.bottom.style', $event, {styledComponent: 'line'})"/>
        </sidebar-layout-control>

        <slider-with-unit
          :value="getStyle('border.bottom.width',{}, {styledComponent: 'line'})"
          :min="divider.lineThicknessOptions.min"
          :max="divider.lineThicknessOptions.max"
          :step="divider.lineThicknessOptions.step"
          :unit-options="divider.dimensionsUnits"
          :label="'Thickness'"
          :show-slider="activeName === 'line'"
          value-can-be-empty
          @change="setStyleFromChild('border.bottom.width', $event, {styledComponent: 'line'})"/>
        <slider-with-unit
          :value="getStyle('width', {}, {styledComponent: 'line'})"
          :slider-limit-by-unit="lineWidth.unit"
          :unit-options="divider.translateUnits"
          :label="'Width'"
          :show-slider="activeName === 'line'"
          value-can-be-empty
          @change="setStyleFromChild('width', $event, {styledComponent: 'line'})"/>
        <slider-with-unit
          :value="getStyle('padding.top',{}, {styledComponent: ''})"
          :min="divider.lineSpaceOptions.min"
          :max="divider.lineSpaceOptions.max"
          :step="divider.lineSpaceOptions.step"
          :unit-options="divider.dimensionsUnits"
          :label="'Space'"
          :show-slider="activeName === 'line'"
          :layout-config="{last:{controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setStyleFromChild('padding.top', $event, {styledComponent: ''});setStyleFromChild('padding.bottom', $event, {styledComponent: ''})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('type')==='icon'"
        title="Icon"
        name="icon">
        <h-color-picker
          :value="getStyle('fill','', {styledComponent: 'icon'})" 
          label="Icon color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon'})"/>
        <slider-with-unit
          :value="getStyle('width',{},{styledComponent: 'icon'})"
          :min="divider.iconSizeOptions.min"
          :max="divider.iconSizeOptions.max"
          :step="divider.iconSizeOptions.step"
          :unit-options="divider.dimensionsUnits"
          :label="'Size'"
          :show-slider="activeName === 'icon'"
          value-can-be-empty
          @change="setStyleFromChild('width', $event, {styledComponent: 'icon'});
                   setStyleFromChild('height', $event, {styledComponent: 'icon'})"/>
        <slider-with-unit
          :value="getStyle('margin.left',{},{styledComponent: 'icon'})"
          :min="divider.iconSpaceOptions.min"
          :max="divider.iconSpaceOptions.max"
          :step="divider.iconSpaceOptions.step"
          :unit-options="divider.dimensionsUnits"
          :label="'Space'"
          :show-slider="activeName === 'icon'"
          :layout-config="{last:{controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setStyleFromChild('margin.left', $event, {styledComponent: 'icon'});
                   setStyleFromChild('margin.right', $event, {styledComponent: 'icon'})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import divider from '../index';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import SelectControlOld from '@/components/controls/SelectOld';

export default {
  name: 'DividerBasicStyleUi',
  components: {
    SliderWithUnit,
    SidebarLayoutControl,
    HColorPicker,
    SelectControlOld,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      divider,
      activeName_: 'line',
    };
  },
  computed: {
    lineWidth() {
      if (this.getProp('type') !== 'icon') {
        return { unit: this.divider.lineWidthOptions };
      }
      return { unit: this.divider.doubleLineWidthOptins };
    },
  },
};
</script>
