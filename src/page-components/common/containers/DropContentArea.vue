<template>
  <div :class="containerClasses">
    <empty-container v-if="showEmptyPlaceholder && !dragging"/>
    <slot/>
  </div>
</template>

<script>
import EmptyContainer from '@/page-components/common/containers/EmptyContainer';

export default {
  name: 'DropContentArea',
  components: { EmptyContainer },
  props: {
    showEmptyPlaceholder: {
      type: Boolean,
      default: false,
    },
    addMinHeight: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    dragging() {
      return this.$store.getters['ui/dragging'];
    },
    containerClasses() {
      let classes = ['w-100', 'h-y-container'];
      if (this.showEmptyPlaceholder) {
        classes.push('drop-content-area-container-empty-small');
      }

      if (this.showEmptyPlaceholder && this.addMinHeight) {
        classes.push('drop-content-area-container-empty');
      }
      return classes;
    },
  },
};
</script>

<style lang="scss">
.drop-content-area-container-empty-small {
  min-height: 20px;
}
.h-ui-dragging {
  .h-ui-drag-source-parent {
    &.h-ui-drag-source-parent-empty {
      background-color: rgba(3, 169, 244, 0.02);
      outline: dotted 2px #03a9f4;
      outline-offset: -2px;
      .h-y-container {
        min-height: 100px;
      }
    }
  }

  .drop-content-area-container-empty-small {
    min-height: 100px;
  }
}
.drop-content-area-container-empty {
  min-height: 100px;
}
</style>
