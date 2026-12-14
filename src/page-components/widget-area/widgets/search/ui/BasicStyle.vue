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
        title="Search input"
        name="searchInput">

        <sidebar-layout-control>
          <select-control
            slot="control"
            :value="getLocalProp('stateInput')"
            :items="searchWidgetConfig.stateInputOptions"
            @change="setLocalProp('stateInput',$event)"/>
        </sidebar-layout-control>
        <h-color-picker
          :value="getAreaMergedStyle('typography',{areaStyledComponent: 'widgetInput',localStyledComponent: 'widget-input',state:getLocalProp('stateInput')}).color"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-input',state:getLocalProp('stateInput')})"/>
        <h-color-picker
          :value="getAreaMergedStyle('background',{areaStyledComponent: 'widgetInput',localStyledComponent: 'widget-input',state:getLocalProp('stateInput')}).color"
          label="Background color"
          @change="setStyleFromChild('background.color', $event,{styledComponent: 'widget-input',state:getLocalProp('stateInput')})"/>
        <h-color-picker
          :value="getAreaMergedStyle('border',{areaStyledComponent: 'widgetInput',localStyledComponent: 'widget-input',state:getLocalProp('stateInput')}).top.color"
          :layout-config="{useSeparator:true}"
          label="Border color"
          @change="setBorder($event.value)"/>

        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Show input placeholder</label>
          <el-switch
            slot="labelRight"
            :value="isPlaceholderVisible"
            @change="togglePlaceholder($event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="isPlaceholderVisible"
          :use-separator="true" 
          label-spacing="extraLarge">
          <h-color-picker
            slot="control"
            :value="getStyle('color', '', { styledComponent: 'widget-input-placeholder', })"
            label="Placeholder color"
            @change="setStyleFromChild('color', $event, { styledComponent: 'widget-input-placeholder', })"/>
        </sidebar-layout-control>

        <sidebar-layout-control >
          <border
            slot="control"
            :value="getAreaMergedStyle('border', {areaStyledComponent: 'widgetInput',localStyledComponent: 'widget-input'},'')"
            :show-color="false"
            @change="setStyleFromChild('border', $event,{styledComponent: 'widget-input'})"/>
        </sidebar-layout-control>



      </el-collapse-item>

      <el-collapse-item
        title="Search button"
        name="searchButton">

        <sidebar-layout-control label-spacing="extraLarge">
          <label slot="label">Display Button</label>
          <el-switch
            slot="labelRight"
            :value="isButtonVisible"
            @change="toggleButton($event)"/>
        </sidebar-layout-control>


        <template v-if="isButtonVisible">
          <sidebar-layout-control label-spacing="extraLarge">
            <label slot="label">Display as Icon Button</label>
            <el-switch
              slot="labelRight"
              :value="isIconButtonVisible"
              @change="toggleIconButton($event)"/>
          </sidebar-layout-control>

          <sidebar-layout-control>
            <select-control
              slot="control"
              :value="getLocalProp('stateButton')"
              :items="searchWidgetConfig.stateButtonOptions"
              @change="setLocalProp('stateButton',$event)"/>
          </sidebar-layout-control>
          <h-color-picker
            :value="getStyle('typography.color','',{styledComponent: 'widget-button',state:getLocalProp('stateButton')})"
            :label="isIconButtonVisible ? 'Icon Color' : 'Text color'"
            @change="setStyleFromChild('typography.color', $event,{styledComponent: 'widget-button',state:getLocalProp('stateButton')})"/>
          <h-color-picker
            :value="getStyle('background.color','',{styledComponent: 'widget-button',state:getLocalProp('stateButton')})"
            :layout-config="{useSeparator:true}"
            label="Background color"
            @change="setStyleFromChild('background.color', $event,{styledComponent: 'widget-button',state:getLocalProp('stateButton')})"/>
          <sidebar-layout-control :use-separator="true">
            <border
              slot="control"
              :value="getStyle('border', {},{styledComponent: 'widget-button', state:getLocalProp('stateButton')})"
              @change="setStyleFromChild('border', $event,{styledComponent: 'widget-button', state:getLocalProp('stateButton')})"/>
          </sidebar-layout-control>
          <typography
            :value="getStyle('typography',{},{styledComponent: 'widget-button'})"
            :layout-config="{last: {labelSpacing: 'none'}}"
            @change="setStyleFromChild('typography', $event,{styledComponent: 'widget-button'})"/>

        </template>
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
import searchWidgetConfig from '../index';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import _ from '@/common/utils/lodash';

export default {
  name: 'BasicStyle',
  components: {
    BackgroundControl,
    Border,
    SidebarLayoutControl,
    Typography,
    TextShadow,
    SliderWithUnit,
    HColorPicker,
  },
  extends: BasicStyleBasePanel,
  mixins: [getAreaMergedStyle],
  data() {
    return { searchWidgetConfig, activeName_: 'widgetBox' };
  },
  computed: {
    isIconButtonVisible() {
      return this.getLocalProp('showIconButton', true);
    },

    isPlaceholderVisible() {
      return this.getLocalProp('showPlaceholder', true);
    },

    isButtonVisible() {
      return this.getLocalProp('showButton', true);
    },
  },
  methods: {
    setBorder($event) {
      let border = {
        top: { color: $event },
        left: { color: $event },
        right: { color: $event },
        bottom: { color: $event },
      };
      this.setStyle('border', border, {
        styledComponent: 'widget-input',
        state: this.getLocalProp('stateInput'),
      });
    },

    toggleIconButton(value) {
      this.setLocalProp('showIconButton', value);

      if (value) {
        this.setStyle('display', 'none', {
          styledComponent: 'widget-button-text',
        });
        this.setStyle('display', 'inline-block', {
          styledComponent: 'widget-button-icon',
        });
      } else {
        this.setStyle('display', 'none', {
          styledComponent: 'widget-button-icon',
        });
        this.setStyle('display', 'inline-block', {
          styledComponent: 'widget-button-text',
        });
      }
    },

    togglePlaceholder(value) {
      this.setLocalProp('showPlaceholder', value);

      if (value) {
        this.setStyle('color', 'inherit', {
          styledComponent: 'widget-input-placeholder',
        });
      } else {
        this.setStyle('color', 'transparent', {
          styledComponent: 'widget-input-placeholder',
        });
      }
    },
    toggleButton(value) {
      this.setLocalProp('showButton', value);

      if (value) {
        this.setStyle('display', 'inline-block', {
          styledComponent: 'widget-button',
        });
      } else {
        this.setStyle('display', 'none !important', {
          styledComponent: 'widget-button',
        });
      }
    },
  },
};
</script>
