<template>
  <div class="el-collapse-item advanced-pro-collapse-item">
    <div
      role="tab"
      aria-expanded="false">
      <div
        class="el-collapse-item__header"
        aria-disabled="true">
        <i class="el-collapse-item__arrow el-icon-arrow-right"/>
        {{ title }}<advanced-pro-badge
          v-if="badge"
          :content="badge"/>
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedProBadge from '@/components/sidebar/panels/AdvancedProBadge';

export default {
  name: 'AdvancedProCollapseItem',
  components: {
    AdvancedProBadge,
  },
  props: {
    title: {
      type: String,
      default: '',
    },
    badge: {
      type: String,
      default: '',
    },
  },
};
</script>

<style scoped>
.advanced-pro-collapse-item .el-collapse-item__header {
  cursor: default;
}
</style>
