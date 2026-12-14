<template/>
<script>
import { OverlaysMixin } from '@/components/page-frame/overlays/overlays-mixin';
import _ from '@/common/utils/lodash';
import { BodyClassMixin } from '@/page-components/base/ui/ui-mixin';

let resizeClass = 'resize-handle';
let resizeVisibleClass = 'resize-handle--show';
export default {
  name: 'SectionOverlays',
  mixins: [OverlaysMixin, BodyClassMixin],
  computed: {
    hoveredColumnId() {
      return this.$store.getters['page/hoveredColumnId'];
    },
    dragging() {
      return this.$store.getters['ui/dragging'];
    },
  },

  watch: {
    dragging(newValue) {
      if (newValue) {
        this.addBodyClass('h-ui-dragging');
      } else {
        this.removeBodyClass('h-ui-dragging');
      }
    },

    hoveredColumnId(newId, oldId) {
      if (this.dragging) {
        return;
      }
      if (oldId != newId) {
        let old = document.querySelector(
          `[v-previewId="${oldId}"] .${resizeVisibleClass}`,
        );
        if (old) {
          old.classList.remove(resizeVisibleClass);
        }
        let el = document.querySelector(
          `[v-previewId="${newId}"] .${resizeClass}`,
        );
        if (el) {
          el.classList.add(resizeVisibleClass);
        }
      }
    },
  },
};
</script>

<style>
</style>
