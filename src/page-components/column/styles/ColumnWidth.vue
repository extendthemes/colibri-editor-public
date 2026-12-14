<template>
  <div>
    <sidebar-layout-control
      v-bind="typeLayoutConfig">
      <label slot="label">{{ label }}</label>
      <select-control-old
        slot="labelRight"
        :value="widthType"
        :items="columnWidthConfig.widthOptions"
        @change="changeWidthType"/>
    </sidebar-layout-control>

    <slider-with-unit
      v-if="showCustomWidthSlider"
      :export-all-data="true"
      :value="getValue('custom')"
      :unit-options="columnWidthConfig.widthUnits"
      :min="widthControlUnitsSettings.min"
      :max="widthControlUnitsSettings.max"
      :step="widthControlUnitsSettings.step"
      :layout-config="{last: getLayoutData('last')}"
      label="Width"
      value-can-be-empty
      @change="setValue('custom',$event, true)"/>

    <sidebar-layout-separator v-if="getLayoutData('useSeparator')"/>
  </div>
</template>

<script>
import SelectControlOld from '@/components/controls/SelectOld';
import columnWidthConfig from '@/page-components/column/styles/column-width';
import RootCommunication from '@/common/mixins/communications/root-communication';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';

import _ from '@/common/utils/lodash';

export default {
  name: 'ColumnWidth',
  components: {
    SelectControlOld,
    SliderWithUnit,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
  },
  mixins: [RootCommunication, SidebarLayoutMixin],
  props: {
    value: {},
    label: {
      default: 'Width',
    },
    mainMediaIsSelected: {
      type: Boolean,
      default: true,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: {
            controlSpacing: 'extraLarge',
          },
        };
      },
    },
    equalColumns: {},
  },

  data() {
    return {
      columnWidthConfig,
      TYPE_VALUES: columnWidthConfig.ColumnWidthTypes,
    };
  },
  computed: {
    widthType() {
      let TYPE_VALUES = this.TYPE_VALUES;
      if (this.equalColumns) {
        return TYPE_VALUES.EQUAL_WIDTH_COLUMNS;
      }
      return this.getValue('type');
    },

    val() {
      return _.merge({}, this.columnWidthConfig.defaultValue, this.value);
    },
    widthControlUnitsSettings() {
      return this.columnWidthConfig.widthUnitsOptions[
        this.getValue('custom.unit')
      ];
    },
    showCustomWidthSlider() {
      if (this.getValue('type') === 'custom' && !this.equalColumns) {
        return true;
      }

      return false;
    },
    typeLayoutConfig() {
      let layoutConfig = {};
      layoutConfig.controlSpacing = 'extraLarge';
      return layoutConfig;
    },
  },
  methods: {
    changeWidthType($event) {
      let TYPE_VALUES = this.TYPE_VALUES;
      if ($event === TYPE_VALUES.EQUAL_WIDTH_COLUMNS) {
        this.changeEqualWidth(true);
        return;
      }
      if (this.equalColumns) {
        this.changeEqualWidth(false);
      }
      this.setValue('type', $event);
    },
    changeEqualWidth(value) {
      this.$emit('changeEqualColumns', value);
    },
  },
};
</script>
