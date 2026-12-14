<template>
  <div
    :style="computedStyle"
    class="h-icon-svg"
    v-html="computedSvg"/>
</template>

<script>
import { getIconAttribution } from '@/common/utils/icons';
export default {
  name: 'SvgIcon',
  props: {
    svg: {
      type: String,
      default: '',
    },
    svgId: {
      type: String,
      default: '',
    },
    width: {
      type: String,
      default: '100%',
    },
    height: {
      type: String,
      default: '100%',
    },
    customSize: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    computedSvg() {
      let attribution = getIconAttribution(this.svgId);
      let icon = `${attribution}${this.svg}`;
      return icon;
    },
    computedStyle() {
      let style = {
      };

      if (this.customSize) {
        style = {
          ...style,
          width: this.$props.width,
          height: this.$props.height,
        };
      }
      return style;
    },
  },
  methods: {},
};
</script>
<style scoped>
.h-icon-svg >>> svg {
  max-height: 100%;
  display: block;
}
</style>
