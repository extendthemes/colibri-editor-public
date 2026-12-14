<template>
  <div
    :style="webFontTopSeparatorStyle"
    class="web-font-separator d-flex align-items-center">
    <p>{{ separatorText }}</p>
  </div>
</template>

<script>
import fontSelectVirtualCollectionConfig from '../font-select-virtual-collection-config';

export default {
  name: 'FontTopSeparator',
  props: {
    separatorText: {
      type: String,
    },
  },
  computed: {
    webFontTopSeparatorStyle() {
      let style = {
        width: `${fontSelectVirtualCollectionConfig.fontSeparator.top.width}px`,
        height: `${
          fontSelectVirtualCollectionConfig.fontSeparator.top.height
        }px`,
      };
      return style;
    },
  },
};
</script>
<style scoped>
.web-font-separator p {
  margin: 0px;
  font-size: 24px;
  font-weight: bold;
}
</style>
