<template>
  <span class="font-fallback">{{ value }}</span>
</template>

<script>
export default {
  name: 'FontIconFallback',
  props: {
    value: {},
  },
};
</script>

<style>
.font-fallback {
  padding-left: 5px;
  padding-right: 5px;
}
</style>
