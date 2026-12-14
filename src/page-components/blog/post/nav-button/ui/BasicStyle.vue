<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Button"
      name="button">
      <typography
        :value="getStyle('typography', {},{styledComponent: 'navigationButton'})"
        :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'navigationButton'})"/>
      <sidebar-layout-control>
        <select-control
          slot="control"
          :value="getLocalProp('stateType','')"
          :items="NavButtonConfig.stateOptions"
          @change="setLocalProp('stateType', $event)"/>
      </sidebar-layout-control>
      <color-gradient
        :value="getStyle('background', {},{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"
        label="Background"
        @change="setStyleFromChild('background', $event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"
        label="Text color"
        @change="setStyleFromChild('typography.color',$event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"/>
      <h-color-picker
        :value="getStyle('border.bottom.color','',{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"
        :layout-config="{useSeparator:true}"
        label="Border color"
        @change="setStyleFromChild('border.bottom.color',$event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')});
                 setStyleFromChild('border.top.color',$event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')})
                 setStyleFromChild('border.left.color',$event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')})
                 setStyleFromChild('border.right.color',$event,{styledComponent: 'navigationButton',state:getLocalProp('stateType')})"/>
      <sidebar-layout-control label-spacing="large">
        <label slot="label">Border type</label>
        <select-control-old
          slot="labelRight"
          :value="getStyle('border.bottom.style','',{styledComponent: 'navigationButton'})"
          :items="borderConfig.styles"
          @change="setStyle('border.bottom.style', $event,{styledComponent: 'navigationButton'});
                   setStyle('border.top.style', $event,{styledComponent: 'navigationButton'});
                   setStyle('border.left.style', $event,{styledComponent: 'navigationButton'});
                   setStyle('border.right.style', $event,{styledComponent: 'navigationButton'})"/>
      </sidebar-layout-control>

      <slider-with-unit
        v-if="getStyle('border.bottom.style','',{styledComponent: 'navigationButton'})!=='none'"
        :value="getStyle('border.bottom.width',{},{styledComponent: 'navigationButton'})"
        :min="NavButtonConfig.borderThicknessOptions.min"
        :max="NavButtonConfig.borderThicknessOptions.max"
        :step="NavButtonConfig.borderThicknessOptions.step"
        :unit-options="NavButtonConfig.dimensionsUnits"
        :label="'Border thickness'"
        value-can-be-empty
        @change="setStyleFromChild('border.top.width', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.left.width', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.right.width', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.bottom.width', $event,{styledComponent: 'navigationButton'})"/>

      <slider-with-unit
        :value="getStyle('border.top.radius.left',{},{styledComponent: 'navigationButton'})"
        :min="NavButtonConfig.borderRadiusOptions.min"
        :max="NavButtonConfig.borderRadiusOptions.max"
        :step="NavButtonConfig.borderRadiusOptions.step"
        :unit-options="NavButtonConfig.dimensionsUnits"
        :label="'Border radius'"
        value-can-be-empty
        @change="setStyleFromChild('border.top.radius.left', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.top.radius.right', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.bottom.radius.left', $event,{styledComponent: 'navigationButton'});
                 setStyleFromChild('border.bottom.radius.right', $event,{styledComponent: 'navigationButton'});"/>
      <box-shadow
        :value="getStyle('boxShadow', {},{styledComponent: 'navigationButton'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('boxShadow', $event,{styledComponent: 'navigationButton'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import NavButtonConfig from '../index';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import SelectControlOld from '@/components/controls/SelectOld';
import borderConfig from '@/common/node-structure/styles/border';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';

export default {
  name: 'ArchiveNavButtonBasicStyle',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
    BoxShadow,
    SelectControlOld,
    ColorGradient,
  },
  extends: BasicStyleBasePanel,
  data() {
    return { borderConfig, NavButtonConfig, activeName_: 'button' };
  },
};
</script>
