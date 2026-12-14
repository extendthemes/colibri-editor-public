<template>
  <span
    class="colibri-undo-redo-buttons">
    <span
      :class="undoClasses"
      @click="$history.undo()">
      <el-tooltip content="Undo">
        <svgicon
          :width="iconSize"
          :height="iconSize"
          name="font-awesome/undo-alt-solid"/>
      </el-tooltip>
    </span>
    <span
      :class="redoClasses"
      @click="$history.redo()">
      <el-tooltip content="Redo">
        <svgicon
          :width="iconSize"
          :height="iconSize"
          name="font-awesome/redo-alt-solid"/>
      </el-tooltip>
    </span>
  </span>
</template>
<script>
import _ from '@/common/utils/lodash';

export default {
  name: 'WordpressUndoRedoButtons',
  data() {
    return {
      iconSize: '16',
      iconsBaseClasses: [
        'colibri-undo-redo-button',
        'd-flex',
        'align-items-center',
        'justify-content-center',
      ],
    };
  },
  computed: {
    undoClasses() {
      let classes = _.cloneDeep(this.iconsBaseClasses);
      if (this.$history.canUndo) {
        classes.push('colibri-undo-redo-button--enabled');
      }
      return classes;
    },

    redoClasses() {
      let classes = _.cloneDeep(this.iconsBaseClasses);
      if (this.$history.canRedo) {
        classes.push('colibri-undo-redo-button--enabled');
      }
      return classes;
    },
  },
  mounted() {
    top.jQuery(this.$el).insertAfter('.devices-wrapper');

    top
      .jQuery('#customize-footer-actions .collapse-sidebar-label')
      .html('Hide');
  },
};
</script>
<style lang="scss">
.colibri-undo-redo-buttons {
  $icon-normal-color: #191e23;
  $icon-hover-color: #0073aa;
  display: none;
  float: right;
  height: 100%;
  cursor: pointer;
  align-items: center;
  .colibri-undo-redo-button {
    opacity: 0.2;
    height: 100%;
    padding: 0 11px;
    cursor: not-allowed;
    fill: $icon-normal-color;
    &.colibri-undo-redo-button--enabled {
      cursor: pointer;
      opacity: 1;
      &:hover {
        fill: $icon-hover-color;
      }
    }
  }
}
@media (min-width: 1025px) {
  .colibri-undo-redo-buttons {
    display: flex;
  }
}
</style>
