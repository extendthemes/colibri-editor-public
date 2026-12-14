<template>
  <partial-panel-pro-preview
    :type="type"
    usource="template-part/change"/>
</template>
<script>
import PartialPanelProPreview from './PartialPanelProPreview';

export default {
  name: 'PartialPanel',
  components: {
    PartialPanelProPreview,
  },
  props: {
    type: {
      type: String,
      default: 'header',
    },
  },
};
</script>
<style>
.position-relative {
  position: relative;
}
</style>
