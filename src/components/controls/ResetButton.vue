<template>

  <i
    class="el-icon-refresh refresh-button"
    @click="onClick"/>

</template>

<script>
export default {
  name: 'ResetButton',
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    onClick($event) {
      if (this.disabled) {
        return;
      }
      this.$emit('click', $event);
    },
  },
};
</script>

<style scoped>
.refresh-button {
  font-size: 16px;
  cursor: pointer;
}
</style>
