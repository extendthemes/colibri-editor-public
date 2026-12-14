<template>
  <el-tooltip
    :content="content"
    effect="dark"
    placement="top">
    <span class="advanced-pro-badge">PRO</span>
  </el-tooltip>
</template>

<script>
export default {
  name: 'AdvancedProBadge',
  props: {
    content: {
      type: String,
      default: 'Available in Colibri PRO.',
    },
  },
};
</script>

<style scoped>
.advanced-pro-badge {
  display: inline-block;
  height: 14px;
  margin: -2px 0 -2px 6px;
  padding: 0 6px;
  border-radius: 3px;
  background-color: #d0021b;
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  line-height: 14px;
  vertical-align: middle;
  cursor: default;
}
</style>
