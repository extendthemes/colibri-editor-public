<template>
  <input
    ref="inputRef"
    :step="step"
    :value="localValue"
    class="numeric"
    type="number"
    @change="change($event)"
    @focus="changeFocusState(true)"
    @blur="changeFocusState(false)"
    @input="input($event)">
</template>
<script>
export default {
  name: 'Numeric',
  props: {
    value: {
      type: [String, Number],
      default: '',
    },
    min: {
      type: [String, Number],
      default: 0,
    },
    max: {
      type: [String, Number],
      default: 100,
    },

    valueCanBeEmpty: {
      type: Boolean,
      default: true,
    },
    step: {
      type: [String, Number],
    },
  },

  data() {
    return {
      localValue: this.value,
      inputIsValid: true,
      focused: false,
    };
  },

  watch: {
    value(newVal, oldVal) {
      if (!this.valueCanBeEmpty && newVal === '') {
        this.localValue = this.min;
        this.$emit('change', this.localValue);
      } else {
        this.localValue = newVal;
      }
    },
    localValue(newVal, oldVal) {
    },
  },

  methods: {
    change($event) {
      this.updateInputValidity();
      this.updateLocalValue($event);
      if (!this.valueCanBeEmpty && this.localValue === '') {
        this.localValue = this.min;
      }
      if (this.localValue !== this.value) {
        this.$emit('change', this.localValue);
      }
    },

    input($event) {
      this.updateInputValidity();
      this.updateLocalValue($event);
      if (this.localValue !== this.value) {
        this.$emit('input', this.localValue);
      }
    },
    updateInputValidity() {
      this.inputIsValid = this.$refs.inputRef.checkValidity();
    },
    updateLocalValue($event) {
      let newValue = $event.target.value;

      if (Number(newValue) < this.min) {
        this.localValue = this.min;
        this.$refs.inputRef.value = this.min;
        return;
      }
      if (Number(newValue) > this.max) {
        this.localValue = this.max;
        this.$refs.inputRef.value = this.max;
        return;
      }
      this.localValue = newValue;
    },

    changeFocusState(value) {
      this.focused = value;

      if (value) {
        this.$emit('focus');
      } else {
        this.$emit('blur');
      }
    },

    isFocused() {
      return this.focused;
    },
  },
};
</script>
