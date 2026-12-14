<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Widget area background"
        name="widgetAreaBackground">
        <background-control
          :types="getSetting('background.types','')"
          :value="getStyle('background', {}, {styledComponent: ''})"
          label-color="Background color"
          @change="setStyleFromChild('background', $event, {styledComponent: ''})"/>
      </el-collapse-item>
      <el-collapse-item
        title="Widget area border"
        name="widgetAreaBorder">
        <border
          :value="getStyle('border', {}, {styledComponent: ''})"
          @change="setStyleFromChild('border', $event, {styledComponent: ''})"/>
      </el-collapse-item>
      <el-collapse-item
        title="General widget"
        name="generalWidget">
        <background-control
          :types="getSetting('background.types','')"
          :value="getStyle('background', {},{styledComponent: 'widgetBox'})"
          label-color="Background color"
          @change="setStyleFromChild('background', $event,{styledComponent: 'widgetBox'})"/>
        <slider-with-unit
          :value="getStyle('margin.bottom',{},{styledComponent: 'widgetBox'})"
          :min="configWidgetArea.spaceBetweenWidgetsOptions.min"
          :max="configWidgetArea.spaceBetweenWidgetsOptions.max"
          :step="configWidgetArea.spaceBetweenWidgetsOptions.step"
          :unit-options="configWidgetArea.dimensionsUnits"
          :label="'Space between widgets'"
          value-can-be-empty
          @change="setStyleFromChild('margin.bottom', $event,{styledComponent: 'widgetBox'})"/>

        <text-align-ui-wrapper :options="{styledComponent: 'widgetBox'}"/>
      </el-collapse-item>
      <el-collapse-item
        title="General widget border"
        name="generalWidgetBorder">
        <border
          :value="getStyle('border', {},{styledComponent: 'widgetBox'})"
          @change="setStyleFromChild('border', $event,{styledComponent: 'widgetBox'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="General widget title"
        name="generalWidgetTitle">
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetTitle'})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetTitle'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'widgetTitle'})"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'widgetTitle'})"/>

        <text-shadow
          :value="getStyle('textShadow', {},{styledComponent: 'widgetTitle'})"
          @change="setStyleFromChild('textShadow', $event,{styledComponent: 'widgetTitle'})"/>

        <text-align-ui-wrapper :options="{styledComponent: 'widgetTitle'}"/>
      </el-collapse-item>
      <el-collapse-item
        title="General widget list"
        name="generalWidgetList">
        <sidebar-layout-control label-spacing="large">
          <label slot="label">Show bullets</label>
          <el-switch
            slot="labelRight0"
            :value="getBullet()"
            @change="setBullet($event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getStyle('margin.left',{},{styledComponent: 'widgetListItem'})"
          :min="configWidgetArea.listMarginOffsetOptions.min"
          :max="configWidgetArea.listMarginOffsetOptions.max"
          :step="configWidgetArea.listMarginOffsetOptions.step"
          :unit-options="configWidgetArea.dimensionsUnits"
          :label="'List offset'"
          value-can-be-empty
          @change="setStyleFromChild('margin.left', $event, {styledComponent: 'widgetListItem'})"/>
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {},{styledComponent: 'widgetListItem'})"
            label-border-type="List item border type"
            label-border-size="List item border"
            label-border-color="List item border color"
            @change="setStyleFromChild('border', $event,{styledComponent: 'widgetListItem'})"/>
        </sidebar-layout-control>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetListItem'})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetListItem'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetListItemLink'})"
          label="Link color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetListItemLink'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetListItemLink',state: 'hover'})"
          label="Link hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetListItemLink',state: 'hover'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'widgetListItem'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'widgetListItem'});
                   setStyleFromChild('typography', $event,{styledComponent: 'widgetListItemLink'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="General widget input"
        name="generalWidgetInput">
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getStyle('border', {},{styledComponent: 'widgetInput'})"
            @change="setStyleFromChild('border', $event,{styledComponent: 'widgetInput'})"/>
        </sidebar-layout-control>
        <h-color-picker
          :value="getStyle('background.color','',{styledComponent: 'widgetInput'})"
          label="Background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'widgetInput'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetInput'})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetInput'})"/>
        <h-color-picker
          :value="getStyle('typography.color','',{styledComponent: 'widgetInput',state:'focus'})"
          label="Text focus color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widgetInput',state:'focus'})"/>
        <typography
          :value="getStyle('typography', {},{styledComponent: 'widgetInput'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'widgetInput'})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import Border from '@/components/sidebar/panels/style/Border';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';
import configWidgetArea from '../index';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'WidgetAreaBasicStyle',
  components: {
    TextAlignUiWrapper,
    SidebarLayoutControl,
    SelectControl,
    BackgroundControl,
    Border,
    HColorPicker,
    Typography,
    TextShadow,
    SliderWithUnit,
  },
  extends: ContentBasePanel,
  data() {
    return {
      configWidgetArea,
      activeName_: 'widgetAreaBackground',
    };
  },
  computed: {
    storeOptions() {
      return { styledComponent: 'widgetBox' };
    },
  },
  methods: {
    getBullet() {
      return !(
        this.getStyle('listStyleType', '', {
          styledComponent: 'widgetList',
        }) !== 'disc'
      );
    },
    setBullet($event) {
      if ($event) {
        this.setStyle('listStyleType', 'disc', {
          styledComponent: 'widgetList',
        });
      } else {
        this.setStyle('listStyleType', 'none', {
          styledComponent: 'widgetList',
        });
      }
    },
  },
};
</script>
