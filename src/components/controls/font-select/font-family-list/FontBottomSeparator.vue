<template>
  <div
    :style="webFontBottomSeparatorStyle"
    class="web-font-bottom-separator"/>
</template>

<script>
import fontSelectVirtualCollectionConfig from '../font-select-virtual-collection-config';

export default {
  name: 'FontBottomSeparator',
  computed: {
    webFontBottomSeparatorStyle() {
      let style = {
        width: `${
          fontSelectVirtualCollectionConfig.fontSeparator.bottom.width
        }px`,
        height: `${
          fontSelectVirtualCollectionConfig.fontSeparator.bottom.height
        }px`,
      };
      return style;
    },
  },
};
</script>
<style scoped>
</style>
