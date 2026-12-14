<template>
  <page-sections v-show="useAdvancedUi && !hasSelection" usource="sidebar-main"/>
</template>

<script>
import PageSections from '@/components/sidebar/PageSections';

export default {
  name: 'SidebarSectionsList',
  components: { PageSections },
  computed: {
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
    hasSelection() {
      return this.$store.getters['page/selectedNodeId'] != -1;
    },
  },
};
</script>

<style scoped>
</style>
