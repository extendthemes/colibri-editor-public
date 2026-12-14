<template>
  <sidebar-layout-control
    control-spacing="extraLarge"
    class="advanced-pro-states">
    <label slot="label">State<advanced-pro-badge :content="tooltip"/></label>
    <div
      slot="control"
      class="el-button-group colibri-select-buttons-container advanced-pro-states__buttons"
      aria-disabled="true">
      <div class="h-row no-gutters">
        <span
          v-for="(label, index) in labels"
          :key="index"
          :class="{ 'is-selected': index === selected }"
          class="el-button el-button--default h-col sidebar-select-button use-opacity-disable">
          <span>{{ label }}</span>
        </span>
      </div>
    </div>
  </sidebar-layout-control>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import AdvancedProBadge from '@/components/sidebar/panels/AdvancedProBadge';

export default {
  name: 'AdvancedProStates',
  components: {
    SidebarLayoutControl,
    AdvancedProBadge,
  },
  props: {
    labels: {
      type: Array,
      default() {
        return [];
      },
    },
    selected: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      tooltip: 'Styling the element states (hover, active...) is available in Colibri PRO.',
    };
  },
};
</script>

<style scoped>
.advanced-pro-states__buttons {
  width: 100%;
  pointer-events: none;
}
</style>
