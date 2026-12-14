<template>
  <div
    v-if="select"
    class="el-select advanced-pro-field"
    aria-disabled="true">
    <div class="el-input el-input--suffix">
      <input
        :value="value"
        type="text"
        readonly="readonly"
        tabindex="-1"
        autocomplete="off"
        placeholder="Select"
        class="el-input__inner">
      <span class="el-input__suffix">
        <span class="el-input__suffix-inner">
          <i class="el-select__caret el-input__icon el-icon-arrow-up"/>
        </span>
      </span>
    </div>
  </div>
  <div
    v-else
    class="el-input advanced-pro-field"
    aria-disabled="true">
    <input
      :value="value"
      type="text"
      readonly="readonly"
      tabindex="-1"
      autocomplete="off"
      class="el-input__inner">
  </div>
</template>

<script>
export default {
  name: 'AdvancedProField',
  props: {
    value: {
      type: [String, Number],
      default: '',
    },
    select: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.advanced-pro-field {
  pointer-events: none;
}
</style>
