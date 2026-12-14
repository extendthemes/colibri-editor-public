<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Layout structure"
        name="layoutStrucutre">

        <slot name="topSlot"/>

        <sidebar-layout-control
          control-spacing="extraLarge">
          <label slot="label">Container width</label>
          <select-control
            slot="control"
            :value="getValue('width')"
            :items="sectionConfig.widthItems"
            @change="setProp('width', $event)"/>
        </sidebar-layout-control>


        <height
          :value="getStyle('customHeight')"
          :main-media-is-selected="mainMediaIsSelected"
          :model-id="modelId"
          :layout-config="heightLayoutConfig"
          :show-height-full-screen="showHeightFullScreen"
          label="Container height"
          @change="setStyleFromChild('customHeight', $event)"/>

        <vertical-align
          v-if="showVerticalAlignment"
          :value="getValue('verticalAlign')"
          :layout-config="{useSeparator:true}"
          label="Content Position"
          control-spacing="none"
          @change="setPropInMedia('verticalAlign', $event)"/>

        <sidebar-layout-control v-if="showEnableSectionHeader">
          <label slot="label">Enable block header</label>
          <el-switch
            slot="labelRight"
            :value="getValue('showHeader')"
            @change="changeShowHeader"/>
        </sidebar-layout-control>

        <pro-more-options
          :block="true"
          usource="section/overlap"/>

      </el-collapse-item>
      <el-collapse-item
        title="Spacing"
        name="spacing">
        <sidebar-layout-control label-spacing="none">
          <label slot="label">Top spacing</label>
          <media-selector slot="labelRight"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getInheritedStyle('sectionSpacing', 'padding.top')"
          :min="styleSectionConfig.paddingOptions.min"
          :max="styleSectionConfig.paddingOptions.max"
          :step="styleSectionConfig.paddingOptions.step"
          :unit-options="styleSectionConfig.dimensionsUnits"
          @change="setStyleFromChild('padding.top',$event)"/>
        <sidebar-layout-control label-spacing="none">
          <label slot="label">Bottom spacing</label>
          <media-selector slot="labelRight"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getInheritedStyle('sectionSpacing', 'padding.bottom')"
          :min="styleSectionConfig.paddingOptions.min"
          :max="styleSectionConfig.paddingOptions.max"
          :step="styleSectionConfig.paddingOptions.step"
          :unit-options="styleSectionConfig.dimensionsUnits"
          :layout-config="{last:{controlSpacing:'none'}}"
          @change="setStyleFromChild('padding.bottom',$event)"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="!disabledUi"
        title="Manage rows"
        name="manageRows">
        <sidebar-layout-control>
          <label slot="label">Layout Preview</label>
          <a
            slot="labelRight"
            class="sidebar-link-button"
            @click="handleAddRow">
            Add row
          </a>
        </sidebar-layout-control>

        <sidebar-layout-control control-spacing="none">
          <element-list-preview
            slot="control"
            :rows="rowsIds"
            :show-row-overlay="true"/>
        </sidebar-layout-control>
      </el-collapse-item>








    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SelectControl from '@/components/controls/Select';
import HButton from '@/components/controls/Button';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import Height from '@/components/sidebar/panels/content/Height';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import PropertyList from '@/page-components/common/mixins/property-list';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import { HeightTypes } from '@/common/node-structure/props/custom-height';
import ResetButton from '@/components/controls/ResetButton';
import ElementListPreview from '@/components/controls/ElementListPreview';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

import { sectionConfig } from '@/page-components/section/data/config';
import styleSectionConfig from '@/page-components/section/index';

import InputWithDelay from '@/components/controls/InputWithDelay';
import { LayoutPreviewUtilsMixin } from '@/page-components/row/mixins/preview-utils';
import sectionIndex from '../index';
import StyleWithGlobal from '@/components/sidebar/panels/common/mixins/style-with-global-defaults';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
export default {
  name: 'SectionContent',
  components: {
    ProMoreOptions,
    InputWithDelay,
    SidebarAddButton,
    ElementListPreview,
    ResetButton,
    MediaSelector,
    VerticalAlign,
    Height,
    SelectControl,
    HButton,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
    SliderWithUnit,
  },
  extends: ContentBasePanel,
  mixins: [PropertyList, StyleWithGlobal, LayoutPreviewUtilsMixin],
  props: {
    showContainerHeight: {
      type: Boolean,
      default: true,
    },
    showEnableSectionHeader: {
      type: Boolean,
      default: true,
    },
    showHeightFullScreen: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      sectionConfig,
      styleSectionConfig,
      sectionIndex,
      defaultValue: sectionConfig.defaultValue,
      activeName_: 'layoutStrucutre',
    };
  },
  computed: {
    labelSpacingOverlapPrevious() {
      if (this.sectionIsOverlapped) {
        return 'large';
      }
      return 'none';
    },
    rows() {
      let header = this.getValue('showHeader')
        ? _.get(this.selection, 'slots.header', [])
        : [];
      let children = _.get(this.selection, 'children', []);
      return header.concat(children);
    },
    rowsIds() {
      return this.getPreviewStructure(this.rows.map(row => row.id));
    },
    showVerticalAlignment() {
      if (this.getStyle('customHeight.type') === HeightTypes.FIT_TO_CONTENT) {
        return false;
      }

      return true;
    },
    heightLayoutConfig() {
      let layoutConfig = {
        last: {
          controlSpacing: 'large',
        },
      };
      if (this.getStyle('customHeight.type') === HeightTypes.FIT_TO_CONTENT) {
        layoutConfig.useSeparator = true;
        layoutConfig.last.controlSpacing = 'none';
      }
      return layoutConfig;
    },

    labelSpacingGaEvent() {
      if (this.getProp('sendGAEvent')) {
        return 'large';
      }
      return 'none';
    },

    styleOverlapHeight() {
      let options = { styledComponent: 'inner' };
      let obj = _.cloneDeep(this.getStyle('margin.top', {}, options));
      if (obj.value) {
        obj.value = Math.abs(obj.value);
      }
      return obj;
    },

    sectionIsOverlapped() {
      return (
        this.getStyle('margin.top.value', null, {
          styledComponent: 'inner',
        }) !== null
      );
    },
  },
  methods: {
    toValueNegative(value) {
      if (value.value) {
        value.value = -Math.abs(value.value);
      }
      return value;
    },


    changeShowHeader(value) {
      if (value) {
        let header = _.get(
          sectionConfig.defaultElement['node'],
          'slots.header',
          [],
        );
        let currentHeader = _.get(this.selection, 'slots.header', []);
        if (!currentHeader || !currentHeader.length) {
          this.$store.dispatch('page/ADD_NODE', {
            element: _.cloneDeep(header[0]),
            slot: 'header',
            parentId: this.selection.id,
          });
        }
      }

      this.setProp('showHeader', value);
    },
    handleAddRow() {
      let element = {
        name: 'hop-row',
        children: [{ name: 'hop-column' }, { name: 'hop-column' }],
      };
      this.$store.dispatch('page/ADD_NODE', {
        element,
        parentId: this.model.id,
      });
    },
    setGADataAttrs(name, value) {
      let attrs = this.getLocalProp('attrs');

      if (name === 'ga-event' && value === false) {
        let dataAttrs = [
          'ga-event',
          'ga-scroll-action',
          'ga-is-variation',
          'ga-variation-no',
        ].map(value => `data-${value}`);

        attrs = _.omit(attrs, dataAttrs);

        this.setLocalProp('attrs', attrs);
      } else {
        name = `data-${name}`;

        if (_.isBoolean(value)) {
          value = value ? '1' : '0';
        }

        if (!value) {
          attrs = _.omit(attrs, name);
        } else {
          attrs = _.set(attrs, name, value);
        }
        this.setLocalProp('attrs', attrs);
      }
    },
  },
};
</script>

<style scoped>
</style>
