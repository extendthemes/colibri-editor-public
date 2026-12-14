<template>
  <sidebar-layout-control
    :use-separator="getLayoutData('useSeparator')"
    :label-spacing="getLayoutData('last.labelSpacing')"
    :control-spacing="getLayoutData('last.controlSpacing')">
    <label slot="label">{{ label }}</label>

    <units
      v-if="showUnits"
      slot="labelRight"
      :disabled="disabled"
      :items="unitOptions"
      :value="getValue('unit')"
      @change="setUnit($event)"/>
    <reset-button
      v-if="useResetButton"
      slot="labelRight0"
      @click="$emit('reset')"/>
    <slider
      slot="control"
      :disabled="disabled"
      :tooltip="'hover'"
      :min-input="minInput"
      :min="sliderLimits.min"
      :max="sliderLimits.max"
      :value="getValue('value')"
      :step="sliderLimits.step"
      :value-can-be-empty="valueCanBeEmpty"
      :enforce-input-limits="enforceInputLimits"
      show-input
      @change="setSliderValue($event)"/>
  </sidebar-layout-control>
</template>

<script>
import _ from '@/common/utils/lodash';
import Media from '../sidebar/panels/common/Media';
import SelectControl from './Select';
import Slider from './Slider';
import vueSlider from 'vue-slider-component';
import Units from '@/components/controls/Units';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ResetButton from '@/components/controls/ResetButton';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';


export default {
  name: 'SliderWithUnit',
  components: {
    Media,
    SelectControl,
    Slider,
    vueSlider,
    Units,
    SidebarLayoutControl,
    ResetButton,
  },
  mixins: [SidebarLayoutMixin],
  props: {
    unitOptions: {},
    sliderLimitByUnit: {
      type: Object,
      default() {
        return undefined;
      },
    },
    value: {
      type: Object | String,
      default() {
        return {};
      },
    },
    label: {
      type: String,
      default: '',
    },
    enforceInputLimits: {
      type: Boolean,
      default: false,
    },
    minInput: {
      type: [String, Number],
    },
    min: {
      type: [String, Number],
    },
    max: {
      type: [String, Number],
    },
    step: {
      type: [String, Number],
      default: 1,
    },
    showSlider: {
      type: Boolean,
      default: true,
    },
    valueCanBeEmpty: {
      type: Boolean,
      default: true,
    },
    useResetButton: {
      type: Boolean,
      default: false,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },

    unitsDefaults: {
      type: Object,
      default() {
        return {};
      },
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    exportAllData: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    showUnits() {
      if (Array.isArray(this.unitOptions) && this.unitOptions.length > 1) {
        return true;
      }

      return false;
    },
    sliderLimits() {
      let config = {};
      if (!this.sliderLimitByUnit) {
        config = {
          min: this.min,
          max: this.max,
          step: this.step,
        };
      } else {
        const unitConfig = _.get(
          this.sliderLimitByUnit,
          _.get(this.value, 'unit'),
          {},
        );
        config = {
          min: unitConfig.min,
          max: unitConfig.max,
          step: unitConfig.step,
        };
      }

      return config;
    },
  },
  methods: {
    setSliderValue(newValue) {
      if (this.exportAllData) {
        this.setValue('', {
          unit: this.getValue('unit'),
          value: newValue,
        });
      } else {
        this.setValue('value', newValue);
      }
    },
    setUnit(newUnit) {
      let newState = {};


      newState.unit = newUnit;

      if (_.isEmpty(this.unitsDefaults)) {
        newState.value = '';
      } else {
        newState.value = _.get(this.unitsDefaults, newUnit);
      }

      this.setValue('', newState);
    },
    setValue(path, value) {
      this.$emit('change', {
        path,
        value,
      });
    },

    getValue(path) {
      return _.get(this.value, path);
    },
  },
};
</script>
<style scoped>
.unit-link {
  padding: 2px;
  color: #1c86f2;
  font-size: 0.675rem;
}
</style>
