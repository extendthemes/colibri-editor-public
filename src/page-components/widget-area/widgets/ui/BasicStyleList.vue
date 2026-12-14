<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Widget box"
        name="widgetBox">
        <sidebar-layout-control :use-separator="true">
          <background-control
            slot="control"
            :value="getAreaMergedStyle('background', {areaStyledComponent: 'widgetBox',localStyledComponent: 'widget-box'})"
            :types="getSetting('background.types')"
            label-color="Background color"
            @change="setStyleFromChild('background', $event,{styledComponent: 'widget-box'})"/>
        </sidebar-layout-control>
        <border
          :value="getAreaMergedStyle('border', {areaStyledComponent: 'widgetBox',localStyledComponent: 'widget-box'})"
          @change="setStyleFromChild('border', $event,{styledComponent: 'widget-box'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="Widget title"
        name="widgetTitle">
        <h-color-picker
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetTitle',localStyledComponent: 'widget-title'}).color"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-title'})"/>
        <typography
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetTitle',localStyledComponent: 'widget-title'})"
          :layout-config="{last: {labelSpacing: 'large'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'widget-title'})"/>
        <text-shadow
          :value="getAreaMergedStyle('textShadow',{areaStyledComponent: 'widgetTitle',localStyledComponent: 'widget-title'})"
          @change="setStyleFromChild('textShadow', $event,{styledComponent: 'widget-title'})"/>
      </el-collapse-item>
      <el-collapse-item
        title="Widget list"
        name="widgetList">
        <sidebar-layout-control label-spacing="large">
          <label slot="label">Show bullets</label>
          <el-switch
            slot="labelRight0"
            :value="getBullet()"
            @change="setBullet($event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getAreaMergedStyle('margin.left',{areaStyledComponent: 'widgetListItem',localStyledComponent: 'widget-list-item'})"
          :min="configWidgetArea.listMarginOffsetOptions.min"
          :max="configWidgetArea.listMarginOffsetOptions.max"
          :step="configWidgetArea.listMarginOffsetOptions.step"
          :unit-options="configWidgetArea.dimensionsUnits"
          :label="'List offset'"
          value-can-be-empty
          @change="setStyleFromChild('margin.left', $event, {styledComponent: 'widget-list-item'})"/>
        <sidebar-layout-control :use-separator="true">
          <border
            slot="control"
            :value="getAreaMergedStyle('border',{areaStyledComponent: 'widgetListItem',localStyledComponent: 'widget-list-item'})"
            label-border-type="List item border type"
            label-border-size="List item border"
            label-border-color="List item border color"
            @change="setStyleFromChild('border', $event,{styledComponent: 'widget-list-item'})"/>
        </sidebar-layout-control>
        <h-color-picker
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetListItem',localStyledComponent: 'widget-list-item'}).color"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-list-item'})"/>
        <h-color-picker
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetListItemLink',localStyledComponent: 'widget-list-item-link'}).color"
          label="Link color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-list-item-link'})"/>
        <h-color-picker
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetListItemLink',localStyledComponent: 'widget-list-item-link',state:'hover'}).color"
          label="Link hover color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-list-item-link',state: 'hover'})"/>
        <typography
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetListItem',localStyledComponent: 'widget-list-item'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('typography', $event,{styledComponent: 'widget-list-item'});
                   setStyleFromChild('typography', $event,{styledComponent: 'widget-list-item-link'})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import { getAreaMergedStyle } from '@/page-components/widget-area/mixins';
import Border from '@/components/sidebar/panels/style/Border';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import HColorPicker from '@/components/controls/ColorPicker';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import configWidgetArea from '@/page-components/widget-area/index';

export default {
  name: 'BasicStyle',
  components: {
    BackgroundControl,
    Border,
    SidebarLayoutControl,
    HColorPicker,
    TextShadow,
    Typography,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  mixins: [getAreaMergedStyle],
  data() {
    return { configWidgetArea, activeName_: 'widgetBox' };
  },
  methods: {
    getBullet() {
      return !(
        this.getAreaMergedStyle('listStyleType', {
          areaStyledComponent: 'widgetList',
          localStyledComponent: 'widget-list',
          object: false,
        }) !== 'disc'
      );
    },
    setBullet($event) {
      if ($event) {
        this.setStyle('listStyleType', 'disc', {
          styledComponent: 'widget-list',
        });
      } else {
        this.setStyle('listStyleType', 'none', {
          styledComponent: 'widget-list',
        });
      }
    },
  },
};
</script>
