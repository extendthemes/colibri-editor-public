<template>
  <h-component :disabled-ui="true">
    <model-renderer
      :is-preview="isPreview"
      :model="sections"
      :disabled-ui="disabledSections"/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import ModelRenderer from '@/page-components/common/ModelRenderer';
import { shouldDisableUi } from '@/page-components/copyright/utils';
import walkNode from '@/common/node-structure/utils/walk-nodes';

const settings = {
  isLayout: true,
};
export default {
  name: 'HopSidebar',
  components: { ModelRenderer, HComponent },
  extends: ComponentBase,

  computed: {
    disabledSections() {
      let copyrightSection;
      let disabled = {};
      copyrightSection = shouldDisableUi(this.sections);
      if (copyrightSection) {
        disabled[copyrightSection.id] = true;
      }
      _.each(this.model.children, section => {
        if (_.has(disabled, section.id)) {
          walkNode(section, node => {
            if (!_.has(disabled, node.id)) {
              disabled[node.id] = true;
            }
          });
        }
      });

      return disabled;
    },
    sections() {
      return this.model.children;
    },
  },
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
