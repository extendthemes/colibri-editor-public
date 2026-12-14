<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Layout structure"
        name="layoutStructure">

        <hero-settings
          v-if="showHeroSettings"
          :panels-data="panelsData"/>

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
          label="Content Position"
          control-spacing="none"
          @change="setPropInMedia('verticalAlign', $event)"/>

        <down-arrow-settings :panels-data="panelsData"/>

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
          value-can-be-empty
          label-spacing="large"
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
          value-can-be-empty
          @change="setStyleFromChild('padding.bottom',$event)"/>
      </el-collapse-item>
      <el-collapse-item
        title="Manage rows"
        name="manageRows">
        <available-in-pro usource="hero/content"/>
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
import HeroSettings from './content/HeroSettings';
import { sectionConfig } from '@/page-components/section/data/config';
import InputWithDelay from '@/components/controls/InputWithDelay';
import { LayoutPreviewUtilsMixin } from '@/page-components/row/mixins/preview-utils';
import sectionIndex from '../index';
import HeroSettingsVisibilityMixin from './mixins/content/hero-settings-visibility';
import AvailableInPro from '@/components/controls/free/AvailableInPro';
import styleSectionConfig from '@/page-components/section/index';
import StyleWithGlobal from '@/components/sidebar/panels/common/mixins/style-with-global-defaults';
import SettingsButton from '@/components/controls/SettingsButton';
import DownArrowSettings from '@/page-components/hero-section/ui/content/DownArrowSettings';

export default {
  name: 'SectionContent',
  components: {
    DownArrowSettings,
    SettingsButton,
    AvailableInPro,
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
    HeroSettings,
  },
  extends: ContentBasePanel,
  mixins: [
    PropertyList,
    LayoutPreviewUtilsMixin,
    HeroSettingsVisibilityMixin,
    StyleWithGlobal,
  ],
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
      sectionIndex,
      defaultValue: sectionConfig.defaultValue,
      activeName_: 'layoutStructure',
      styleSectionConfig,
    };
  },
  computed: {
    labelSpacingOverlapPrevious() {
      if (this.getProp('overlapSection')) {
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
      return layoutConfig;
    },
  },
  methods: {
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
  },
};
</script>
