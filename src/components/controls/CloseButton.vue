<template>
  <el-button
    :class="buttonClasses"
    :type="type"
    @click="$emit('click')">
    <svgicon
      name="font-awesome/plus"
      width="14"
      height="10"/>
  </el-button>
</template>

<script>
export default {
  name: 'CloseButton',
  props: {
    type: {
      type: String,
      default: 'primary',
    },
  },
  computed: {
    buttonClasses() {
      let baseClass = 'close-button-container';
      let typeClass = `${baseClass}__${this.type}`;
      return [baseClass, typeClass];
    },
  },
};
</script>
<style lang="scss">
.close-button-container {
  &.close-button-container__danger {
    fill: white;
    &:hover {
      fill: white;
    }
  }
}
</style>
