<template>


  <p
    :class="['font-name',{'is-selected': currentFontIsActive}]"
    :style="demoTextStyle"
    @click="handlePickerFont">
    {{ family }}
  </p>

</template>

<script>
import _ from '@/common/utils/lodash';
import fontSelectVirtualCollectionConfig from '../font-select-virtual-collection-config';

export default {
  name: 'FontFamilyContainer',
  props: {
    value: {},
    isWebFont: {
      type: Boolean,
      default: false,
    },
    activeFont: {},
  },
  data() {
    return {
      fontSelectVirtualCollectionConfig,
    };
  },
  computed: {
    demoTextStyle() {
      let fontIsEmpty = _.isEmpty(this.value);
      if (!fontIsEmpty) {
        let family = this.value.family;
        let category = this.value.category;
        return {
          fontFamily: `${family}, ${category}`,
        };
      }
    },
    family() {
      return _.get(this.value, 'family');
    },
    fontContainerComputedStyle() {
      let style = {
        width: `${fontSelectVirtualCollectionConfig.font.width}px`,
        height: `${fontSelectVirtualCollectionConfig.font.height}px`,
      };

      return style;
    },
    currentFontIsActive() {
      return this.activeFont === this.value.family;
    },
  },
  mounted() {},
  methods: {
    handlePickerFont() {
      this.$emit('change', this.value);
    },
  },
};
</script>
<style scoped>
</style>
