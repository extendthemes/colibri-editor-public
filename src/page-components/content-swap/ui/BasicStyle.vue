<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Normal"
        name="normal">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {}, styleStoreOptions.normal)"
          label-color="Background color"
          @change="setStyleFromChild('background', $event, styleStoreOptions.normal)"/>
        <slider-with-unit
          :value="getStyle('padding.left', {}, styleStoreOptions.normal)"
          :min="configContentSwap.innerPaddingOptions.min"
          :max="configContentSwap.innerPaddingOptions.max"
          :step="configContentSwap.innerPaddingOptions.step"
          :unit-options="configContentSwap.dimensionsUnits"
          :label="'Inner padding'"
          value-can-be-empty
          @change="setStyleFromChild('padding.left', $event, styleStoreOptions.normal);
                   setStyleFromChild('padding.right', $event, styleStoreOptions.normal)"/>
        <typography-for-container-popup
          :store-options="styleStoreOptions.normal"
          :layout-config="{last: {labelSpacing: 'none'}}"/>
      </el-collapse-item>
      <el-collapse-item
        title="Hover"
        name="hover">
        <background-control
          :types="getSetting('background.types')"
          :value="getStyle('background', {}, styleStoreOptions.hover)"
          label-color="Background color"
          @change="setStyleFromChild('background', $event, styleStoreOptions.hover)"/>
        <slider-with-unit
          :value="getStyle('padding.left', {}, styleStoreOptions.hover)"
          :min="configContentSwap.innerPaddingOptions.min"
          :max="configContentSwap.innerPaddingOptions.max"
          :step="configContentSwap.innerPaddingOptions.step"
          :unit-options="configContentSwap.dimensionsUnits"
          :label="'Inner padding'"
          value-can-be-empty
          @change="setStyleFromChild('padding.left', $event, styleStoreOptions.hover);
                   setStyleFromChild('padding.right', $event, styleStoreOptions.hover)"/>
        <typography-for-container-popup
          :store-options="styleStoreOptions.hover"
          :layout-config="{last: {labelSpacing: 'none'}}"/>
      </el-collapse-item>
      <el-collapse-item
        title="Entire box"
        name="entireBox">
        <border
          :show-border-radius="false"
          :value="getStyle('border', {}, styleStoreOptions.container)"
          @change="setStyleFromChild('border', $event, styleStoreOptions.container)"/>
        <border
          :show-type="false"
          :show-control="false"
          :show-color="false"
          :value="getStyle('border', {}, styleStoreOptions.container)"
          @change="onChangeBorderRadius"/>
        <sidebar-layout-separator/>

        <box-shadow
          :layout-config="{last: {labelSpacing: 'none'}}"
          :value="getStyle('boxShadow', {}, styleStoreOptions.container)"
          @change="setStyleFromChild('boxShadow', $event, styleStoreOptions.container)"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script>
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import Border from '@/components/sidebar/panels/style/Border';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import TypographyForContainerPopup from '@/components/sidebar/panels/style/TypographyForContainerPopup';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';
import Config from '@/page-components/content-swap/index';
import _ from '@/common/utils/lodash';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import configContentSwap from '../index';
export default {
  name: 'ContentSwapBasicStyleUi',
  components: {
    TypographyForContainerPopup,
    SidebarLayoutSeparator,
    Border,
    BoxShadow,
    BackgroundControl,
    SidebarLayoutControl,
    SelectControl,
    SliderWithUnit,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      styleStoreOptions: {
        normal: {
          styledComponent: 'normal',
        },
        hover: {
          styledComponent: 'hover',
        },
        container: {
          styledComponent: '',
        },
      },
      Config,
      configContentSwap,
      activeName_: 'normal',
    };
  },
  computed: {
    contentSwapSidesIds() {
      let contentSwapChildren = _.get(this.model, 'children', []);
      let normalSideId = _.get(contentSwapChildren, '[0].id');
      let hoverSideId = _.get(contentSwapChildren, '[1].id');
      return {
        normal: normalSideId,
        hover: hoverSideId,
      };
    },
    propsStoreOptions() {
      let normalOptions = {
        nodeId: this.contentSwapSidesIds.normal,
      };
      let hoverOptions = {
        nodeId: this.contentSwapSidesIds.hover,
      };
      return {
        normal: normalOptions,
        hover: hoverOptions,
      };
    },
  },
  watch: {
    styledComponent(value) {
      this.activeName = value;
    },
    activeName(val) {
      if (val === 'normal') {
        this.styledComponent = 'normal';
      }
      if (val === 'hover') {
        this.styledComponent = 'hover';
      }
    },
  },
  methods: {
    onChangeBorderRadius(border) {
      this.setStyleFromChild(
        'border',
        border,
        this.styleStoreOptions.container,
      );
    },
  },
};
</script>
