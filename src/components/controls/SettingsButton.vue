<template>
  <sidebar-select-button
    :disabled="disabled"
    :is-selected="true"
    :gray-disable="true"
    @click="handleClick">
    <svgicon name="font-awesome/pencil"/>
  </sidebar-select-button>
</template>
<script>
import SidebarSelectButton from '@/components/controls/SidebarSelectButton';
export default {
  name: 'SettingsButton',
  components: { SidebarSelectButton },
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handleClick(event) {
      if (this.disabled) {
        return;
      }

      this.$emit('click', event);
    },
  },
};
</script>
