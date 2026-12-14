<template>
  <content-renderer 
    v-if="!isPreview" />
  <hop-shortcode
    v-else
    :shortcode="shortcode"/>
</template>

<script>
import ContentRenderer from '@/components/page-frame/renderers/ContentRenderer';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
export default {
  name: 'HopPageContent',
  components: { HopShortcode, ContentRenderer },
  computed: {
    isPreview() {
      return this.$parent.isPreview;
    },
    shortcode() {
      let shortcode = {
        tag: 'colibri_wc_product_content',
        attrs: {
          named: {},
        },
      };
      return shortcode;
    },
  },
};
</script>
