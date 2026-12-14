<template>
  <unlink-note v-show="ancestor" >
    <svgicon
      name="font-awesome/exclamation-circle-solid"
      class="ancestor-text-icon"
      width="12"
      height="12"/>
    <span class="ancestor-text-style" >NOTE: You are editing {{ ancestor }} state</span>
  </unlink-note>
</template>

<script>
import InfoBox from '@/components/ui/InfoBox';
import UnlinkNote from '@/components/controls/UnlinkNote';
export default {
  name: 'AncestorInfo',
  components: { UnlinkNote, InfoBox },
  props: {
    ancestor: {
      type: [String, Boolean],
      default: false,
    },
  },
};
</script>
<style scoped>
.ancestor-text-style {
  flex-grow: 1;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  color: #4a4a4a;
}
.ancestor-text-icon {
  margin-right: 5px;
}
</style>
