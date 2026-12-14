<template>
  <div>
    <sidebar-layout-control v-bind="enableButtonLayoutConfig">
      <label slot="label">Enabled</label>
      <el-switch
        slot="labelRight"
        :disabled="disabled"
        :value="getValue('enabled')"
        @change="setValue('enabled', $event)"
        @input="setValue('enabled', $event)"/>
    </sidebar-layout-control>

    <div v-show="getValue('enabled')">
      <sidebar-layout-control label-spacing="extraLarge">
        <label slot="label">Divider style</label>
        <select-separator
          slot="labelRight"
          :position="position"
          :disabled="disabled"
          :value="getValue('type')"
          :items="typeOptions"
          @change="handleChangeType($event)"/>
      </sidebar-layout-control>

      <h-color-picker
        :disabled="disabled"
        :value="getValue('color')"
        label="Color"
        @change="setValue('color', $event,true)"/>

      <slider-with-unit
        :value="getValue('height')"
        :disabled="disabled"
        :unit-options="heightUnits"
        :min="heightControlUnitsSettings.min"
        :max="heightControlUnitsSettings.max"
        :step="heightControlUnitsSettings.step"
        :show-slider="showSlider && getValue('enabled')"
        label="Divider height"
        @change="setValue('height', $event, true)"
        @reset="handleReset('height')"/>

      <sidebar-layout-control
        v-if="currentTypeCanBeNegative"
        label-spacing="none">
        <label slot="label">Negative</label>
        <el-switch
          slot="labelRight"
          :disabled="disabled"
          :value="getValue('negative')"
          @change="setValue('negative', $event)"
          @input="setValue('negative', $event)"/>
      </sidebar-layout-control>


    </div>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import Separator from '@/common/node-structure/props/separator';
import RootCommunication from '@/common/mixins/communications/root-communication';
import SelectControl from '@/components/controls/Select';
import HColorPicker from '@/components/controls/ColorPicker';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import Slider from '@/components/controls/Slider';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import ResetButton from '@/components/controls/ResetButton';
import SelectSeparator from '@/components/controls/SelectSeparator';
import BasePanel from '@/components/sidebar/panels/BasePanel';

export default {
  name: 'Separator',
  components: {
    ResetButton,
    Slider,
    SelectControl,
    HColorPicker,
    SliderWithUnit,
    SidebarLayoutControl,
    SelectControlOld,
    SelectSeparator,
    BasePanel,
  },
  extends: BasePanel,
  mixins: [RootCommunication],
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    position: {
      type: String,
      default: 'top',
    },
    showSlider: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showNegativeControl: true,
      typeOptions: Separator.typeOptions,
      heightUnits: Separator.heightUnitsOptions,
      typeSettings: Separator.typeSettings,
    };
  },
  computed: {
    val() {
      return _.merge({}, Separator.default, this.value);
    },
    heightControlUnitsSettings() {
      return Separator.heightUnitsSettings[this.getValue('height.unit')];
    },
    currentTypeCanBeNegative() {
      return _.get(this.typeSettings, `[${this.getValue('type')}].hasNegative`);
    },
    enableButtonLayoutConfig() {
      let layoutConfig = {};
      if (this.getValue('enabled')) {
        layoutConfig.labelSpacing = 'large';
      } else {
        layoutConfig.labelSpacing = 'none';
      }

      return layoutConfig;
    },
    currentStateIsNormal() {
      return this.state === '';
    },
    disabled() {
      return !this.currentStateIsNormal;
    },
  },
  methods: {
    handleChangeType(newTypeValue) {
      let separatorDefaultSize = this.typeSettings[newTypeValue].defaultSize;

      if (separatorDefaultSize) {
        let height = {
          unit: 'px',
          value: separatorDefaultSize,
        };
        this.setValue('height', height);
      }
      if (this.getValue('negative') === true) {
        let separatorCopy = _.cloneDeep(this.value);
        separatorCopy.type = newTypeValue;
        separatorCopy.negative = false;

        this.setValue('', separatorCopy);
      } else {
        this.setValue('type', newTypeValue);
      }
    },
  },
};
</script>
