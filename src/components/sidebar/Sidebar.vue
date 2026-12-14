<template>
  <selection-panels class="selectionPanels"/>
</template>

<script>
import SelectionPanels from './panels/SelectionPanels';

export default {
  name: 'Sidebar',
  components: {
    SelectionPanels,
  },
};
</script>

<style scoped>
.selectionPanels {
  overflow-y: hidden;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 100%;
  background-color: white;
  z-index: 99999;
  box-sizing: border-box;
}

.selectionPanels * {
  box-sizing: border-box;
}
</style>
