<template>
  <div
    :class="proBadgeClasses.badgeClass">
    PRO
  </div>
</template>
<script>
import ProMixin from '@/common/mixins/pro-mixin';
export default {
  name: 'ColibriProBadge',
  mixins: [ProMixin],
};
</script>
