<template>
  <div class="h-ui-empty-state sortable-ignore">
    <svgicon
      class="empty-state-insert align-self-center"
      name="font-awesome/plus"
      width="23px"
      height="23px"
      @click.native="showInsertElements"
      @mousedown.native="prevent"
      @touchstart.native="prevent"
      @pointerdown.native="prevent"/>
  </div>
</template>

<script>
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';

export default {
  name: 'EmptyContainer',
  mixins: [AddPanelMixin],
  methods: {
    prevent(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    showInsertElements(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.openAddPanelInComponentsState();
    },
  },
};
</script>

<style lang="scss">
.h-ui-empty-state-container {
  background-color: rgba(3, 169, 244, 0.02);
  width: 100%;
  position: relative;

  .h-column__v-align {
    min-width: 50px;
  }
}

.h-ui-empty-state {
  display: flex;
  justify-content: center;
  position: absolute !important;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  align-items: center;
  color: white;
}

.h-ui-dragging {
  .h-ui-empty-state {
    display: none;
  }
}
.empty-state-insert {
  cursor: pointer;
  border-radius: 100%;
  background-color: $theme-controls-primary-color;
  border-radius: 100%;
  padding: 5px;
  box-shadow: 0px 0px 1px 0px #ffffff;
}
</style>
