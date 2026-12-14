<template>
  <input
    ref="input"
    v-model="val"
    @focus="$emit('focus')"
    @blur="$emit('blur')"
    @input="updateValue($event.target.value)"
    @change="emitChange">
</template>

<script type="text/ecmascript-6">
export default {
  name: 'VuePatternInput',
  props: {
    value: {
      required: true,
      type: [Number, String],
    },
    regExp: {
      type: RegExp,
      default: null,
    },
    replacement: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      val: '',
    };
  },
  watch: {
    value(val) {
      if (val !== this.val) {
        this.updateValue(val);
      }
    },
  },
  mounted() {
    this.updateValue(this.value);
  },
  methods: {
    formatValue(val) {
      const formattedValue = val
        .toString()
        .replace(this.regExp, this.replacement);
      return formattedValue;
    },
    updateValue(val) {
      const formattedValue = this.formatValue(val);
      this.val = formattedValue;
      this.emitInput(formattedValue);
    },
    emitInput(val) {
      this.$emit('input', val);
    },
    emitChange() {
      this.$emit('change', this.val);
    },
  },
};
</script>

<style>
</style>
