<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Layout structure"
        name="layoutStructure">
        <sidebar-layout-control>
          <label slot="label">Equal width columns</label>
          <el-switch
            slot="labelRight"
            :value="getProp('layout.equalWidth')"
            @change="convertEqualWidth($event, model)"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          v-if="isNavigationRow && !isInsideFullSection"
          :use-separator="true">
          <label slot="label">Full Background</label>
          <el-switch
            slot="labelRight"
            :value="getProp('fullBackground')"
            @change="setProp('fullBackground', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('layout.equalWidth')">
          <label slot="label">Columns per row</label>
          <select-control
            slot="control"
            :value="getPropInMedia('layout.itemsPerRow')"
            :items="Row.Ui.itemsPerRow"
            @change="setPropInMedia('layout.itemsPerRow', $event)"/>
        </sidebar-layout-control>

        <sidebar-layout-control label-spacing="none">
          <label slot="label">Make columns equal height</label>
          <el-switch
            slot="labelRight"
            :value="getPropInMedia('layout.equalHeight')"
            @change="setPropInMedia('layout.equalHeight', $event)"/>
        </sidebar-layout-control>

      </el-collapse-item>

      <el-collapse-item
        title="Spacing and alignment"
        name="spacing">
        <column-spacing
          :value="columnSpacingData"
          @change="onColumnSpacingChange"/>
        <vertical-align
          v-if="!getPropInMedia('layout.equalHeight')"
          :value="getPropInMedia('layout.verticalAlign')"
          label="Columns vertical position"
          @change="setPropInMedia('layout.verticalAlign', $event)"/>
        <horizontal-align
          :value="getPropInMedia('layout.horizontalAlign')"
          :layout-config="{last: {controlSpacing: 'none'}}"
          label="Columns horizontal position"
          @change="setPropInMedia('layout.horizontalAlign', $event)"/>
      </el-collapse-item>

      <el-collapse-item
        v-if="!disabledUi"
        title="Manage columns"
        name="manageColumns">
        <sidebar-layout-control control-spacing="none">
          <label slot="label">{{ layoutPreviewLabel }}</label>
          <media-selector slot="labelRight0"/>
          <a
            slot="labelRight1"
            class="sidebar-link-button"
            @click="handleAddColumn">
            Add column
          </a>
          <element-list-preview
            slot="control"
            :rows="rowsIds"/>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';

import SelectControl from '@/components/controls/Select';
import { Row } from '@/page-components/row/index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import HButton from '@/components/controls/Button';
import ElementListPreview from '@/components/controls/ElementListPreview';

import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import { LayoutUtilsMixin } from '@/page-components/row/mixins/layout-utils';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import SidebarAddButton from '@/components/controls/SidebarAddButton';

import { sectionConfig } from '@/page-components/section/data/config';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import AddColumnMixin from '@/page-components/row/ui/mixins/add-column';
import { LayoutPreviewUtilsMixin } from '@/page-components/row/mixins/preview-utils';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import { ELEMENTS } from '@/page-components/components-list';
import { NavigationRowMixin } from '@/page-components/row/mixins/navigation-row';
import { ColumnSpacingForRowMixin } from '@/page-components/row/ui/mixins/column-spacing';

export default {
  name: 'RowUi',
  components: {
    ColumnSpacing,
    HorizontalAlign,
    VerticalAlign,
    SidebarAddButton,
    MediaSelector,
    SelectControl,
    ElementListPreview,
    HButton,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [
    LayoutUtilsMixin,
    AddColumnMixin,
    LayoutPreviewUtilsMixin,
    ColumnSpacingForRowMixin,
    NavigationRowMixin,
  ],
  data() {
    return {
      columnIsAdding: false,
      sectionConfig,
      activeName_: 'layoutStructure',
    };
  },
  computed: {
    rowsIds() {
      return this.getPreviewStructure([this.model.id]);
    },
    isInsideFullSection() {
      const navigationWidth = this.parentWidth;
      return navigationWidth === sectionConfig.WidthTypesEnum.FULL_WIDTH;
    },
    layoutType() {
      let equalWidth = this.getProp('layout.equalWidth');
      if (equalWidth) {
        return 'grid';
      } else {
        return 'columns';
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
  },
  created() {
    this.Row = Row;
  },
  methods: {
    handleAddColumn() {
      if (this.columnIsAdding) {
        return;
      }

      this.columnIsAdding = true;

      this.$nextTick(() => {
        this.columnIsAdding = false;
      });
      let element = this.getColumnElement(this.model, this.layoutType);

      this.$store.dispatch('page/ADD_NODE', {
        element,
        parentId: this.modelId,
      });
    },
  },
};
</script>

<style>
</style>
