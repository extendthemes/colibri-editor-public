<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        name="layoutStructure"
        title="Layout structure">

        <vertical-align
          :value="getPropInMedia('verticalAlign')"
          label="Content position"
          @change="setPropInMedia('verticalAlign', $event)"/>

        <text-align-ui-wrapper :layout-config="{last: {controlSpacing: 'none'}}"/>

      </el-collapse-item>

      <el-collapse-item
        name="spacing"
        title="Spacing">

        <column-spacing
          :show-inherit-inner-gap="true"
          :value="columnSpacingData"
          @change="onColumnSpacingChange"/>

        <slider-with-unit
          :use-reset-button="true"
          :value="getVSpace"
          :value-can-be-empty="true"
          label="Content elements vertical spacing"
          @change="setPropInMediaFromChild('layout.vSpace', $event)"
          @reset="setPropInMediaFromChild('layout.vSpace', '', {unset : true})"/>

      </el-collapse-item>

    </el-collapse>

  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import columnConfig from '@/page-components/column/index';
import Height from '@/components/sidebar/panels/content/Height';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import ColumnWidth from '@/page-components/column/styles/ColumnWidth';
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
  name: 'LoopItemContent',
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
    overlapIsActive() {
      let translate = this.getStyle('transform.translate');
      let translateX = _.get(translate, 'x.value');
      let translateY = _.get(translate, 'y.value');
      return (
        isNotEmptyButCanBeZero(translateX) || isNotEmptyButCanBeZero(translateY)
      );
    },

    showVerticalAlignment() {
      if (this.getStyle('customHeight.type') === HeightTypes.FIT_TO_CONTENT) {
        return false;
      }

      return true;
    },

    getVSpace() {
      let value = this.getPropInMedia('layout.vSpace');
      return _.merge({}, this.getSiteGlobal('vSpace'), value);
    },
  },
  created() {
    this.Row = Row;
  },
  methods: {},
};
</script>

<style scoped>
</style>
