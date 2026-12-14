<template>
  <sidebar-button
    :color="color"
    :icon-name="iconName"
    :custom-width="customWidth"
    :width="width"
    :show-icon="showIcon"
    :disabled="disabled"
    @click="$emit('click', $event)">
    <slot/>
  </sidebar-button>
</template>

<script>
import SidebarButton from '@/components/controls/SidebarButton';
export default {
  name: 'SidebarAddButton',
  components: { SidebarButton },
  props: {
    iconName: {
      type: String,
      default: 'font-awesome/plus-circle',
    },
    color: {
      type: String,
      default: 'primary',
    },
    customWidth: {
      type: Boolean,
      default: false,
    },
    width: {
      type: String,
      default: '100%',
    },
    showIcon: {
      type: Boolean,
      default: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
