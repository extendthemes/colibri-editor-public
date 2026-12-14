<template>
  <div class="sidebar-panel-colors">
    <sidebar-layout-container
      top-spacing="none"
      bottom-spacing="none">
      <panel-cache 
        :selection="selection" 
        type="content"/>
    </sidebar-layout-container>
  </div>
</template>

<script>
import BasePanel from './BasePanel';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';

import InfoBox from '@/components/ui/InfoBox';
import AncestorInfo from '@/components/sidebar/panels/common/AncestorInfo';
import PanelCache from '@/components/sidebar/panels/PanelCache';

export default {
  name: 'ContentPanel',
  components: {
    PanelCache,
    AncestorInfo,
    InfoBox,
    BasePanel,
    SidebarLayoutContainer,
  },
  extends: BasePanel,
  props: {
    selectionModel: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  computed: {
    model() {
      return this.selectionModel;
    },
  },
};
</script>

<style scoped>
</style>
