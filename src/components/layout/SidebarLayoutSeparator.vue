<template>
  <div
    :style="separatorComputedStyle"
    class="h-row no-gutters"/>
</template>

<script>
import colorConfig from './config/colors';

export default {
  name: 'SidebarLayoutSeparator',
  computed: {
    separatorComputedStyle() {
      return {
        borderBottom: `solid 1px ${colorConfig.separatorBorder}`,
        marginBottom: '14px',
        marginTop: '14px',
        marginLeft: '-20px',
        marginRight: '-20px',
      };
    },
  },
};
</script>
