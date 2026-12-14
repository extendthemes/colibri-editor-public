<template>
  <i :class="[className, 'h-icon-font']">{{ iconId }}</i>
</template>

<script>
export default {
  name: 'FontIconLigature',
  props: {
    className: {
      type: String,
      required: true,
    },
    iconId: {
      required: true,
    },
  },
};
</script>

<style scoped>
</style>
