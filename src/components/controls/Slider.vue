<template>
  <div class="d-flex align-items-center">
    <no-ui-slider-wrapper
      ref="slider"
      :tooltips="true"
      :disabled="disabled"
      :range = "{
        'min': min,
        'max': max
      }"
      :value="sliderValue"
      :step="step"
      :style="computedVueSliderStyle"
      class="slider"
      @slide="handleChangeSliderValue"/>
    <numeric
      v-if="showInput"
      :value="value"
      :disabled="disabled"
      :min="inputLimits.min"
      :max="inputLimits.max"
      :step="inputLimits.step"
      :value-can-be-empty="valueCanBeEmpty"
      class="slider-input"
      type="number"
      @input="setValue($event)"/>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import Numeric from './Numeric';
import NoUiSliderWrapper from './NoUiSliderWrapper';
import 'nouislider/distribute/nouislider.min.css';
export default {
  name: 'Slider',
  components: {
    Numeric,
    NoUiSliderWrapper,
  },
  props: {
    minInput: {
      default: -1000000,
      type: [String, Number],
    },
    min: {
      default: 0,
      type: [String, Number],
    },
    max: {
      default: 100,
      type: [String, Number],
    },
    show: {
      type: Boolean,
      default: true,
    },
    value: {
      type: [String, Number],
    },
    valueCanBeEmpty: {
      type: Boolean,
      default: true,
    },
    showInput: {
      type: Boolean,
      default: false,
    },
    step: {
      type: Number,
      default: 1,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    enforceInputLimits: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    sliderValue() {
      if (!this.value && this.value !== '0' && this.value !== 0) {
        return this.min;
      }
      return this.value;
    },
    handles() {
      return this.value;
    },
    computedVueSliderStyle() {
      let style = {
        paddingRight: '10px',
        width: '100%',
      };

      return style;
    },
    inputLimits() {
      let limits = {
        step: this.step,
      };
      if (this.enforceInputLimits) {
        limits.min = this.min;
        limits.max = this.max;
      } else {
        limits.min = -10000;
        limits.max = 100000;
      }

      return limits;
    },
    limits() {
      return {
        min: this.min,
        max: this.max,
        step: this.step,
      };
    },
  },
  watch: {
    limits(newValue) {
    },
  },
  methods: {
    setValue: _.debounce(function(newValue) {
      this.$emit('change', newValue);
    }, 50),
    handleChangeSliderValue($event) {
      this.setValue(parseFloat($event.values[0]));
    },
  },
};
</script>

<style scoped>
.slider {
  display: inline-block;
}

.slider-input {
  width: 60px;
  height: 32px;
  font-family: $sidebar-font-family;
  font-size: 12px;
}
</style>
