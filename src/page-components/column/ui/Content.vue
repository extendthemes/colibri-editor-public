<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Layout structure"
        name="layoutStructure">
        <column-width
          :equal-columns="equalColumns"
          :value="getStyle('columnWidth', {}, { styledComponent: 'outer', local : true })"
          :main-media-is-selected="mainMediaIsSelected"
          label="Width type"
          @change="setColumnWidth"
          @changeEqualColumns="convertEqualWidth($event, rowModel)"/>

        <div v-if="equalColumns">
          <sidebar-layout-control
            control-spacing="extraLarge">
            <label slot="label">Columns per row</label>
            <select-control
              slot="control"
              :value="getPropInMedia('layout.itemsPerRow', null, rowOptions)"
              :items="Row.Ui.itemsPerRow"
              @change="setPropInMedia('layout.itemsPerRow', $event, rowOptions)"/>
          </sidebar-layout-control>
        </div>

        <height
          :value="getStyle('customHeight')"
          :show-as-dropdown="true"
          :main-media-is-selected="mainMediaIsSelected"
          :show-height-full-screen="false"
          :layout-config="heightLayoutConfig"
          :model-id="modelId"
          label="Column height"
          @change="setStyleFromChild('customHeight', $event)"/>

        <vertical-align
          v-if="/* disabled */true || showVerticalAlignment"
          :value="getPropInMedia('verticalAlign')"
          label="Content position"
          @change="setPropInMedia('verticalAlign', $event)"/>

        <text-align-ui-wrapper :layout-config="{last: {controlSpacing: 'none'}}"/>



      </el-collapse-item>

      <el-collapse-item
        title="Spacing"
        name="spacing">

        <column-spacing
          :show-inherit-inner-gap="true"
          :value="columnSpacingData"
          @change="onColumnSpacingChange"/>

        <slider-with-unit
          v-if="shoSpaceBetweenContent"
          :value="getVSpace"
          :value-can-be-empty="true"
          :use-reset-button="true"
          label="Content elements vertical spacing"
          @change="setPropInMediaFromChild('layout.vSpace', $event)"
          @reset="setPropInMediaFromChild('layout.vSpace', '', {unset : true})"/>


        <el-popover
          ref="overlapOtherColumnsOptions"
          :dislabed="!overlapIsActive"
          placement="right-start"
          title=""
          width="300"
          trigger="click"
          popper-class="sidebar-popover-container"
          @show="onPopoverOpened">
          <slider-with-unit
            :value="getStyle('transform.translate.y')"
            :min="columnConfig.overlapValueOptions.min"
            :max="columnConfig.overlapValueOptions.max"
            :step="columnConfig.overlapValueOptions.step"
            :unit-options="columnConfig.dimensionsUnits"
            label="Vertical overlap"
            value-can-be-empty
            @change="setStyleFromChild('transform.translate.y', $event)"/>
          <slider-with-unit
            :value="getStyle('transform.translate.x')"
            :min="columnConfig.overlapValueOptions.min"
            :max="columnConfig.overlapValueOptions.max"
            :step="columnConfig.overlapValueOptions.step"
            :unit-options="columnConfig.dimensionsUnits"
            label="Horizontal overlap"
            value-can-be-empty
            @change="setStyleFromChild('transform.translate.x', $event)"/>
          <sidebar-layout-control label-spacing="none">
            <label slot="label">Depth (z-index)</label>
            <el-input
              slot="labelRight"
              :value="getStyle('zIndex','')"
              type="input"
              @input="setStyle('zIndex',$event)"/>
          </sidebar-layout-control>
        </el-popover>

        <sidebar-layout-control
          v-if="showOverlapColumns"
          label-spacing="none">
          <label slot="label">Overlap other columns</label>
          <el-switch
            slot="labelRight0"
            :value="overlapIsActive"
            @change="setOverlap"/>
          <settings-button
            v-popover:overlapOtherColumnsOptions
            slot="labelRight1"
            :disabled="!overlapIsActive"/>
        </sidebar-layout-control>


      </el-collapse-item>
      <el-collapse-item
        v-if="showManageColumn"
        title="Manage columns"
        name="manageColumns">
        <sidebar-layout-control control-spacing="none">
          <sidebar-layout-control
            slot="label"
            control-spacing="none">
            <label slot="label"> {{ layoutPreviewLabel }}</label>
            <media-selector slot="labelRight0"/>
            <a
              slot="labelRight1"
              class="sidebar-link-button"
              @click="selectParent">
              Edit row
            </a>
          </sidebar-layout-control>
          <element-list-preview
            slot="control"
            :current-column-id="model.id"
            :ancestor="ancestor"
            :rows="rowsIds"/>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>

  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import columnConfig from '../index';
import Height from '@/components/sidebar/panels/content/Height';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import ColumnWidth from '../styles/ColumnWidth';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HButton from '@/components/controls/Button';
import { Row } from '@/page-components/row';
import { LayoutUtilsMixin } from '@/page-components/row/mixins/layout-utils';
import { HeightTypes } from '@/common/node-structure/props/custom-height';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import SelectControlOld from '@/components/controls/SelectOld';
import ElementListPreview from '@/components/controls/ElementListPreview';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SettingsButton from '@/components/controls/SettingsButton';
import _ from '@/common/utils/lodash';
import { LayoutPreviewUtilsMixin } from '@/page-components/row/mixins/preview-utils';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import { isNotEmptyButCanBeZero } from '@/common/utils';
import { ColumnSpacingForColumnMixin } from '@/page-components/column/ui/mixins/columns-spacing';

export default {
  name: 'ColumnUi',
  components: {
    ColumnSpacing,
    SliderWithUnit,
    TextAlignUiWrapper,
    SelectControlOld,
    SidebarAddButton,
    HButton,
    SidebarLayoutControl,
    Height,
    VerticalAlign,
    ColumnWidth,
    ElementListPreview,
    MediaSelector,
    SettingsButton,
  },
  extends: ContentBasePanel,
  mixins: [
    LayoutUtilsMixin,
    LayoutPreviewUtilsMixin,
    ColumnSpacingForColumnMixin,
  ],
  data() {
    return {
      activeName_: 'layoutStructure',
      columnConfig,
    };
  },
  computed: {
    showOverlapColumns() {
      return true;
    },
    showManageColumn() {
      return true;
    },
    shoSpaceBetweenContent() {
      return true;
    },
    overlapIsActive() {
      let translate = this.getStyle('transform.translate');
      let translateX = _.get(translate, 'x.value');
      let translateY = _.get(translate, 'y.value');
      return (
        isNotEmptyButCanBeZero(translateX) || isNotEmptyButCanBeZero(translateY)
      );
    },
    rowsIds() {
      if (!this.rowModel) {
        return [];
      }
      return this.getPreviewStructure([this.rowModel.id]);
    },
    stickyVisibilityValue() {
      return this.getLocalProp('stickyHide');
    },
    stickyVisibilityOptions() {
      return [
        { label: 'None', value: '' },
        { label: 'Normal', value: 'normal' },
        { label: 'Sticky', value: 'sticky' },
      ];
    },
    showStickyVisibility() {
      return this.isInsideSticky;
    },

    rowModel() {
      return this.parentModel;
    },

    rowOptions() {
      if (this.model) {
        return {
          nodeId: this.model.parentId,
        };
      }
    },
    equalColumns() {
      return this.getProp('layout.equalWidth', undefined, this.rowOptions);
    },
    layoutType() {
      if (this.equalColumns) {
        return Row.LayoutTypes.GRID;
      } else {
        return Row.LayoutTypes.COLUMNS;
      }
    },
    layoutPreviewLabel() {
      switch (this.layoutType) {
        case Row.LayoutTypes.COLUMNS:
          return 'Layout Preview';
        case Row.LayoutTypes.GRID:
          return 'Grid structure';
      }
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
          labelSpacing: 'large',
        },
      };
      if (this.getStyle('customHeight.type') !== HeightTypes.MIN_HEIGHT) {
        layoutConfig.useSeparator = true;
      } else {
        layoutConfig.useSeparator = false;
      }

      return layoutConfig;
    },
    getVSpace() {
      let value = this.getPropInMedia('layout.vSpace');
      return _.merge({}, this.getSiteGlobal('vSpace'), value);
    },
  },
  created() {
    this.Row = Row;
  },
  methods: {
    setColumnWidth($event) {
      this.setStyleFromChild('columnWidth', $event, {
        styledComponent: 'outer',
        local: true,
      });
      if (this.getStyle('columnWidth', null, { styledComponent: 'outer' })) {
        this.setStyle('columnWidth', null, {
          styledComponent: 'outer',
          unset: true,
        });
      }
    },
    setOverlap($event) {
      let data;
      let options = {};
      if ($event) {
        let value = {
          value: 0,
          unit: '%',
        };
        data = {
          x: value,
          y: value,
        };
      } else {
        options.unset = true;
      }

      this.setStyle('transform.translate', data, options);
    },
    onPopoverOpened() {
      this.showSlider = true;
    },
    handleStickyVisibility(value) {
      this.setLocalProp('stickyHide', value);
    },
  },
};
</script>

<style scoped>
</style>
