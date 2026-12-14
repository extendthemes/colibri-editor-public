<template>
    <div class="resize-handle" />
</template>

<script>
import _ from '@/common/utils/lodash';
import { ELEMENTS } from '@/page-components/components-list';

export default {
  name: 'ResizeHandler',
  watch: {
    '$parent.whileResizing': {
      handler(value) {
        if (value) {
          this.$store.dispatch('ui/resizeTooltip', {
            sectionId: this.$parent.modelId,
            tooltip: this.$parent.resizeTooltip,
          });
        } else {
          this.$store.dispatch('ui/resizeTooltip', null);
        }
      },
    },

    '$parent.resizeTooltip': {
      handler(value) {
        if (this.$parent.whileResizing) {
          this.$store.dispatch('ui/resizeTooltip', {
            sectionId: this.$parent.modelId,
            tooltip: this.$parent.resizeTooltip,
          });
        } else {
          this.$store.dispatch('ui/resizeTooltip', null);
        }
      },
    },
  },
  methods: {
    isLayout(node) {
      return (
        _.indexOf(
          [ELEMENTS.ROW, ELEMENTS.COLUMN, ELEMENTS.SECTION],
          node.name,
        ) != -1
      );
    },
  },
};
</script>
