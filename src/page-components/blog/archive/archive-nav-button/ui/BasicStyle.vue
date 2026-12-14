<template>
  <el-collapse
    v-model="activeName"
    :accordion="true">
    <el-collapse-item
      title="Button"
      name="button">
      <typography
        :value="getStyle('typography', {},{styledComponent: 'paginationNavigationButton'})"
        :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
        @change="setStyleFromChild('typography', $event,{styledComponent: 'paginationNavigationButton'})"/>
      <sidebar-layout-control>
        <select-control
          slot="control"
          :value="getLocalProp('stateType','')"
          :items="archiveNavButton.stateOptions"
          @change="setLocalProp('stateType', $event)"/>
      </sidebar-layout-control>
      <color-gradient
        :value="getStyle('background', {},{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"
        label="Background"
        @change="setStyleFromChild('background', $event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"/>
      <h-color-picker
        :value="getStyle('typography.color','',{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"
        label="Text color"
        @change="setStyleFromChild('typography.color',$event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"/>
      <h-color-picker
        :value="getStyle('border.bottom.color','',{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"
        :layout-config="{useSeparator:true}"
        label="Border color"
        @change="setStyleFromChild('border.bottom.color',$event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')});
                 setStyleFromChild('border.top.color',$event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})
                 setStyleFromChild('border.left.color',$event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})
                 setStyleFromChild('border.right.color',$event,{styledComponent: 'paginationNavigationButton',state:getLocalProp('stateType')})"/>
      <sidebar-layout-control label-spacing="large">
        <label slot="label">Border type</label>
        <select-control-old
          slot="labelRight"
          :value="getStyle('border.bottom.style','',{styledComponent: 'paginationNavigationButton'})"
          :items="borderConfig.styles"
          @change="setStyle('border.bottom.style', $event,{styledComponent: 'paginationNavigationButton'});
                   setStyle('border.top.style', $event,{styledComponent: 'paginationNavigationButton'});
                   setStyle('border.left.style', $event,{styledComponent: 'paginationNavigationButton'});
                   setStyle('border.right.style', $event,{styledComponent: 'paginationNavigationButton'})"/>
      </sidebar-layout-control>

      <slider-with-unit
        v-if="getStyle('border.bottom.style','',{styledComponent: 'paginationNavigationButton'})!=='none'"
        :value="getStyle('border.bottom.width',{},{styledComponent: 'paginationNavigationButton'})"
        :min="archiveNavButton.borderThicknessOptions.min"
        :max="archiveNavButton.borderThicknessOptions.max"
        :step="archiveNavButton.borderThicknessOptions.step"
        :unit-options="archiveNavButton.dimensionsUnits"
        :label="'Border thickness'"
        value-can-be-empty
        @change="setStyleFromChild('border.top.width', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.left.width', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.right.width', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.bottom.width', $event,{styledComponent: 'paginationNavigationButton'})"/>

      <slider-with-unit
        :value="getStyle('border.top.radius.left',{},{styledComponent: 'paginationNavigationButton'})"
        :min="archiveNavButton.borderRadiusOptions.min"
        :max="archiveNavButton.borderRadiusOptions.max"
        :step="archiveNavButton.borderRadiusOptions.step"
        :unit-options="archiveNavButton.dimensionsUnits"
        :label="'Border radius'"
        value-can-be-empty
        @change="setStyleFromChild('border.top.radius.left', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.top.radius.right', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.bottom.radius.left', $event,{styledComponent: 'paginationNavigationButton'});
                 setStyleFromChild('border.bottom.radius.right', $event,{styledComponent: 'paginationNavigationButton'});"/>
      <box-shadow
        :value="getStyle('boxShadow', {},{styledComponent: 'paginationNavigationButton'})"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setStyleFromChild('boxShadow', $event,{styledComponent: 'paginationNavigationButton'})"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import archiveNavButton from '../index';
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
    return { borderConfig, archiveNavButton, activeName_: 'button' };
  },
};
</script>
