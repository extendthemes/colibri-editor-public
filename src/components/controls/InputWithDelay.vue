<template>
  <el-input
    :value="internalValue"
    :clearable="clearable"
    :placeholder="placeholder"
    :disabled="disabled"
    :type="type"
    :rows="rows"
    :suffix-icon="suffixIcon"
    @blur="$emit('blur', internalValue)"
    @input="setValue($event)">
    <slot
      slot="append"
      name="append"/>
    <slot
      slot="prepend"
      name="prepend"/>
  </el-input>
</template>

<script>
export default {
  name: 'InputWithDelay',
  props: {
    value: {
      type: [String, Number],
      default: '',
    },
    delay: {
      type: [String, Number],
      default: 500,
    },
    rows: {
      type: [String, Number],
      default: 2,
    },
    clearable: {
      type: Boolean,
    },
    placeholder: {
      type: String,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    suffixIcon: {},
    type: {},
  },
  data() {
    return {
      delayTimeout: null,
      internalValue: this.$props.value,
    };
  },
  watch: {
    value(newValue, oldValue) {
      this.internalValue = newValue;
    },
  },
  methods: {
    setValue(newValue) {
      this.internalValue = newValue;

      if (newValue !== this.$props.value) {
        this.emitChangeWithDelay(newValue);
      }
    },
    emitChangeWithDelay(newValue) {
      clearTimeout(this.delayTimeout);
      this.delayTimeout = setTimeout(() => {
        this.$emit('input', newValue);
      }, this.$props.delay);
    },
  },
};
</script>
