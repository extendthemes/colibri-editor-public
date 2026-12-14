<template>
  <div
    :class="['options-button-container', {'is-disabled': disabled}]"
    @click="handleClick">
    <svgicon name="font-awesome/cog"/>
  </div>
</template>
<script>
export default {
  name: 'OptionsButton',
  props: {
    disabled: {},
  },
  methods: {
    handleClick(event) {
      if (this.disabled) {
        return;
      }

      this.$emit('click', event);
    },
  },
};
</script>

<style>
.options-button-container {
  display: flex;
  cursor: pointer;
}

.options-button-container.is-disabled {
  cursor: not-allowed;
  fill: #dcdfe6;
  outline: none;
}
</style>
