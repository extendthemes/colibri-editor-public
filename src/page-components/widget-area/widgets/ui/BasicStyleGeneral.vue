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

export default {
  name: 'BasicStyle',
  components: {
    BackgroundControl,
    Border,
    SidebarLayoutControl,
    Typography,
    TextShadow,
    HColorPicker,
  },
  extends: BasicStyleBasePanel,
  mixins: [getAreaMergedStyle],
  data() {
    return { activeName_: 'widgetBox' };
  },
};
</script>
