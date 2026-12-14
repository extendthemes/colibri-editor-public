<template>
  <div>

    <template v-if="sidebars.length">
      <template v-for="(sidebar,index) in sidebars">

        <sidebar-layout-popover
          :key="index"
          :use-separator="index+1 === sidebars.length"
          :has-toggle="true"
          :toggle-value="getSidebarProp(sidebar.value,false, storeOptions.mainSection)"
          :label="sidebar.label"
          label-spacing="extraLarge"
          @toggle="setProp(`sidebars.${sidebar.value}`, $event, forceDesktop(storeOptions.mainSection))">

          <slider-with-unit
            :unit-options="sidebarWidthUnits"
            :value="getStyle('columnWidth.custom', {},getSidebarWidthOptions(sidebar))"
            :units-defaults="{px:300,'%':25}"
            label="Sidebar Width"
            @change="setSidebarColumnWidth($event,sidebar)"/>

        </sidebar-layout-popover>


      </template>
    </template>

    <sidebar-layout-popover
      label-spacing="extraLarge"
      label="Page Background">

      <background-control
        :types="backgroundTypes"
        :value="getStyle('background', null, storeOptions.mainSection)"
        @change="setStyleFromChild('background', $event, storeOptions.mainSection)"/>

    </sidebar-layout-popover>

    <sidebar-layout-popover
      :use-separator="true"
      label-spacing="extraLarge"
      label="Content Background">
      <background-control
        :types="backgroundTypes"
        :value="getStyle('background', null, storeOptions.mainRow)"
        @change="setStyleFromChild('background', $event, storeOptions.mainRow)"/>
    </sidebar-layout-popover>

    <sidebar-layout-popover
      label-spacing="extraLarge"
      label="Page Spacing">

      <slider-with-unit
        :value="getStyle('padding.top', '', storeOptions.mainSection)"
        :max="200"
        :min="0"
        label="Top spacing"
        @change="setStyleFromChild('padding.top', $event, storeOptions.mainSection)"/>

      <slider-with-unit
        :value="getStyle('padding.bottom', null, storeOptions.mainSection)"
        :max="200"
        :min="0"
        :layout-config="{last:{controlSpacing:'none'},useSeparator:true}"
        label="Bottom spacing"
        @change="setStyleFromChild('padding.bottom', $event, storeOptions.mainSection)"/>

      <slider-with-unit
        :value="styleOverlapHeight(storeOptions.mainGrid)"
        :min="sectionIndex.overlapOptions.min"
        :max="sectionIndex.overlapOptions.max"
        :step="sectionIndex.overlapOptions.step"
        :unit-options="sectionIndex.dimensionsUnits"
        :layout-config="{last:{controlSpacing:'none'}}"
        label="Overlap height"
        value-can-be-empty
        @change="setStyleOverlapHeight( $event, storeOptions.mainGrid)"/>
    </sidebar-layout-popover>

    <sidebar-layout-popover
      :use-separator="true"
      label-spacing="extraLarge"
      label="Content Layout">

      <sidebar-layout-control
        control-spacing="extraLarge">
        <label slot="label">Container width</label>
        <select-control
          slot="control"
          :value="getProp('width', '',forceDesktop(storeOptions.mainSection))"
          :items="sectionConfig.widthItems"
          @change="setProp('width', $event, forceDesktop(storeOptions.mainSection))"/>
      </sidebar-layout-control>

      <column-spacing
        :show-inherit-inner-gap="true"
        :hide-inner="true"
        :hide-custom="true"
        :value="getColumnSpacingData(storeOptions.mainRow)"
        @change="setColumnSpacingChange($event,storeOptions.mainRow)"/>

    </sidebar-layout-popover>


    <sidebar-layout-popover
      label-spacing="extraLarge"
      label="Border options">
      <border
        :show-border-radius="true"
        :show-color="true"
        :value="getStyle('border',{},storeOptions.mainRow)"
        @change="setStyleFromChild('border', $event, storeOptions.mainRow)"/>
    </sidebar-layout-popover>

    <sidebar-layout-popover
      label-spacing="none"
      label="Box shadow options">
      <box-shadow
        :value="getStyle('boxShadow',{},storeOptions.mainRow)"
        @change="setStyleFromChild('boxShadow', $event, storeOptions.mainRow)"/>
    </sidebar-layout-popover>

  </div>
</template>
<script>
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import GlobalDataModifiers from '../common/mixins/global-data-modifiers';
import { BACKGROUND_TYPES_VALUES } from '@/common/node-structure/styles/background/background';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutPopover from '@/components/sidebar/panels/common/SidebarLayoutPopover';
import sectionIndex from '@/page-components/section';
import { sectionConfig } from '@/page-components/section/data/config';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import { ColumnSpacingForRowMixin } from '@/page-components/row/ui/mixins/column-spacing';
import rowConfig from '@/page-components/row';
import Border from '@/components/sidebar/panels/style/Border';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import SettingsButton from '@/components/controls/SettingsButton';
import ColumnWidth from '@/page-components/column/styles/ColumnWidth';

const backgroundTypes = [
  BACKGROUND_TYPES_VALUES.IMAGE,
  BACKGROUND_TYPES_VALUES.GRADIENT,
];
export default {
  name: 'TemplatePanel',
  components: {
    ColumnWidth,
    SettingsButton,
    BoxShadow,
    Border,
    ColumnSpacing,
    SidebarLayoutSeparator,
    SidebarLayoutPopover,
    SliderWithUnit,
    SidebarLayoutControl,
    SidebarLayoutContainer,
    BackgroundControl,
  },
  mixins: [GlobalDataModifiers, ColumnSpacingForRowMixin],
  props: {
    template: {
      type: Object,
      default() {
        return {};
      },
    },
    hasSidebar: {
      type: Boolean,
      default: true,
    },
  },

  data() {
    return {
      backgroundTypes,
      sectionIndex,
      sectionConfig,
      sidebarWidthUnits: [
        { label: 'PX', value: 'px' },
        { label: '%', value: '%' },
      ],
      storeOptions: {
        mainSection: {
          styledComponent: 'section',
        },
        mainGrid: {
          styledComponent: 'grid',
        },
        mainRow: {
          styledComponent: 'row',
        },

        sidebars: {
          left: {
            styledComponent: 'sidebar-left',
          },

          right: {
            styledComponent: 'sidebar-right',
          },
        },
      },
    };
  },

  computed: {
    sidebars() {
      return (this.template.sidebars || []).map(sidebar => {
        return {
          value: sidebar,
          label: `Show ${sidebar} sidebar`,
        };
      });
    },
  },

  created() {
    this.basePath = `templates.${this.template.value}`;
  },

  methods: {
    styleOverlapHeight(options = {}) {
      let obj = _.cloneDeep(this.getStyle('margin.top', {}, options));
      if (obj.value) {
        obj.value = Math.abs(obj.value);
      }
      return obj;
    },

    setStyleOverlapHeight(value, options = {}) {
      let _options = {
        ...options,
      };
      this.setStyleFromChild(
        'margin.top',
        this.toValueNegative(value),
        _options,
      );
    },

    toValueNegative(value) {
      if (value.value) {
        value.value = -Math.abs(value.value);
      }
      return value;
    },

    getColumnSpacingData(options = {}) {
      options = {
        ...options,
        media: this.selectedMedia,
      };

      let {
        horizontalGap,
        verticalGap,
        horizontalInnerGap,
        verticalInnerGap,
      } = this.getProp('layout', {}, options);
      return {
        horizontalGap,
        verticalGap,
        horizontalInnerGap,
        verticalInnerGap,
      };
    },

    extractDataFromChangeEvent($event) {
      let data = {};
      if ($event.path) {
        data = _.set({}, $event.path, $event.value);
      } else {
        data = $event.value;
      }
      return data;
    },

    setColumnSpacingChange($event, options = {}) {
      let mediaOptions = {
        ...options,
      };

      let data = this.extractDataFromChangeEvent($event);
      let normalValues = _.cloneDeep(data);
      try {
        delete normalValues.custom;
      } catch (e) {}

      if (normalValues) {
        this.setProp('layout', normalValues, mediaOptions);
        let values = this.getPropByMedia('layout.horizontalGap', '', options);
        let outer_class = rowConfig.computeHorizontalColumnsContainerGapClasses(
          values,
        );

        let inner_class = rowConfig.computeHorizontalColumnsGapClasses(values);
        this.setProp(
          'layout-classes',
          { unset: true },
          {
            ...options,
            media: 'desktop',
          },
        );
        this.setProp(
          'layout-classes',
          { outer_class, inner_class },
          {
            ...options,
            media: 'desktop',
          },
        );
      }
    },

    forceDesktop(options = {}) {
      return {
        ...options,
        media: 'desktop',
      };
    },

    getSidebarProp(sidebar, fallback, styledComponent) {
      let path = `sidebars.${sidebar}`;
      let fallbackFN = _.get(this.template, `fallback.sidebars`, null);

      if (!_.isFunction(fallbackFN)) {
        fallbackFN = () => fallback;
      }

      return this.getProp(path, fallbackFN(sidebar, fallback), styledComponent);
    },

    getSidebarWidthOptions(sidebar) {
      return {
        ...this.storeOptions.sidebars[sidebar.value],

      };
    },

    setSidebarColumnWidth($event, sidebar) {
      let oldValue = this.getStyle(
        'columnWidth.custom',
        {},
        this.getSidebarWidthOptions(sidebar),
      );
      let value = {};
      if ($event.path) {
        value = _.set(oldValue, $event.path, $event.value);
      } else {
        value = $event.value;
      }

      this.setStyle(
        'columnWidth',
        {
          type: 'custom',
          custom: value,
        },
        this.getSidebarWidthOptions(sidebar),
      );
      this.setStyle('maxWidth', value, this.getSidebarWidthOptions(sidebar));
    },
  },
};
</script>
