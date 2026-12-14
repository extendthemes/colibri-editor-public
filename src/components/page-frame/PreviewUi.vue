<template>
  <div
    v-shortkey="shortkeys"
    @shortkey="shortkeysHandlers">
    <resize-tooltip/>
    <section-overlays/>
    <overlays-holder/>
  </div>
</template>

<script>
import '@/assets/sidebar-vue-svg-icons';
import PreviewFontLoader from './PreviewFontLoader';
import _ from '@/common/utils/lodash';
import ResizeTooltip from '@/components/page-frame/section-buttons/RezizeTooltip';
import SectionOverlays from '@/components/page-frame/overlays/SectionOverlays';
import { ShortkeysMixin } from '@/common/utils/shortkeys';
import { BodyClassMixin } from '@/page-components/base/ui/ui-mixin';
import OverlaysHolder from '@/components/page-frame/OverlaysHolder';
export default {
  name: 'PreviewUi',
  components: {
    OverlaysHolder,
    SectionOverlays,
    ResizeTooltip,
  },
  mixins: [PreviewFontLoader, ShortkeysMixin, BodyClassMixin],
  computed: {
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
    activePagePartials() {
      return this.$store.getters['page/activePagePartials'];
    },
    hide() {
      return _.get(this.activePagePartials, ['content', 'dynamic'], false);
    },
    selectionId() {
      return this.$store.getters['page/selectedNode'];
    },
    dragging() {
      return this.$store.getters['ui/dragging'];
    },
  },
  watch: {
    selectionId() {
      this.$store.dispatch('ui/showAddPanel', false);
      this.$store.dispatch('ui/showPresetsPanel', false);
    },
  },
  mounted() {
    document.body.addEventListener('mouseleave', this.mouseLeave);
    document.body.addEventListener('mouseenter', this.mouseEnter);
  },
  beforeDestroy() {
    try {
      document.body.removeEventListener('mouseleave', this.mouseLeave);
      document.body.removeEventListener('mouseenter', this.mouseEnter);
    } catch (e) {}
  },
  methods: {
    mouseEnter() {
      this.addBodyClass('h-ui-iframe-focused');
    },

    mouseLeave() {
      this.removeBodyClass('h-ui-iframe-focused');
      this.$colibri.setHoveredNode({ id: -1 });
    },
  },
};
</script>

<style lang="scss">
@import '../../assets/iframe-customizer.scss';
</style>
