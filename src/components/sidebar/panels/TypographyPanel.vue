<template>
  <global-typography-pro-preview usource="global-typography"/>
</template>

<script>
import GlobalTypographyProPreview from './GlobalTypographyProPreview';

export default {
  name: 'TypographyPanel',
  components: {
    GlobalTypographyProPreview,
  },
  props: {
    openedCollapsible: {
      type: String,
      default: null,
    },
  },
};
</script>
<style lang="scss">
.colibri-global-typography-container {
  .h-ui-content-disabled {
    pointer-events: none;
  }
  .el-collapse-item__content {
    position: relative !important;
    z-index: 0;
  }
}
</style>
<style lang="scss" scoped>
.colibri-global-typography-container {
  .el-collapse-item {
    margin-bottom: 0px;
    border-top: none;
  }
  .el-collapse-item:first-child {
    margin-bottom: 0px;
    border-top: 1px solid #d3d3d3 !important;
  }
}
</style>
