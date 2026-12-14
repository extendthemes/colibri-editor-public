<template>
  <div>
    <model-renderer
      :model-data="modelData"
      :is-preview="true"
      :model="model"/>
  </div>
</template>
<script>
import { exportNodeInnerHtml } from '@/common/utils/html';
import ModelRenderer from '@/page-components/common/ModelRenderer';
import { extractShortcodes, shortcodeParser } from '@/common/utils/shortcodes';
import _ from '@/common/utils/lodash';

export default {
  name: 'ItemTemplate',
  components: { ModelRenderer },
  props: {
    modelData: {
      type: Object,
      default() {
        return {};
      },
    },
    model: {
      type: Object,
      default() {
        return {};
      },
    },
    decorate: {
      type: Boolean,
      default: false,
    },
  },
  provide() {
    return {
      decorate: this.decorate,
    };
  },
  watch: {
    model: {
      deep: true,
      handler(value) {
        this.$nextTick(() => {
          this.$emit('changed', this.getItemData());
        });
      },
      immediate: true,
    },
  },

  methods: {
    getItemData() {
      if (!this.$el) {
        return false;
      }
      let html = exportNodeInnerHtml(this.$el);
      let shortcodes = extractShortcodes(html);

      return {
        template: `[colibri_item_template]
        ${html}
      [/colibri_item_template]
      `,
        shortcodes,
      };
    },
  },
};
</script>

<style scoped>
</style>
