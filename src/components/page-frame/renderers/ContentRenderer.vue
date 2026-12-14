<template>
  <div>
    <partial-renderer type="content"/>
    <insert-options 
      v-if="useAdvancedUi" 
      @mouseenter.native="unsetHoveredNode"/>
  </div>
</template>

<script>
import InsertOptions from '../InsertOptions';
import PreviewFontLoader from '../PreviewFontLoader';
import PartialRenderer from '@/components/page-frame/renderers/PartialRenderer';

export default {
  name: 'ContentRenderer',
  components: {
    PartialRenderer,
    InsertOptions,
  },
  mixins: [PreviewFontLoader],
  computed: {
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
  },
  methods: {
    unsetHoveredNode() {
      this.$colibri.setHoveredNode({id:-1});
    },
  },
};
</script>
