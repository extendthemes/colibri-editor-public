<template>
  <h-component :root="true">
    <hop-shortcode
      :shortcode="shortcode"/>
  </h-component>
</template>

<script>
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import { copyrightDefaultStructure as nodeStructure } from './defaults';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import UiMixin from '@/page-components/base/ui/ui-mixin';
import { getParentOfType } from '@/page-components/utils';
import { ELEMENTS } from '@/page-components/components-list';
import { closePopovers } from '@/common/utils';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.typographyForContainer,
  STYLE_TAB_ITEMS.boxShadow,
];

const settings = {
  styleTabItems,
  nodeStructure,
};

export default {
  name: 'Copyright',
  components: {
    HComponent,
    HopShortcode,
  },
  extends: ComponentBase,
  computed: {
    shortcode() {
      let template = this.getLocalProp('template');
      let shortcode = {
        tag: 'colibri_copyright',
        content: template,
        type: '',
      };
      return shortcode;
    },
  },
  methods: {
    footerNodeId() {
      let footer = getParentOfType(this.$store, this.modelId, ELEMENTS.FOOTER);
      return footer ? footer.id : false;
    },
    selectElement(event) {
      let footerId = this.footerNodeId();
      if (footerId === false) {
        return UiMixin.methods.selectElement.call(this, event);
      }
      closePopovers();
      if (this.canSelect()) {
        event.stopImmediatePropagation();
        this.$colibri.setSelectedNode({ id: footerId });
      }
    },
    mouseoverElement(event) {
      let footerId = this.footerNodeId();
      if (footerId === false) {
        return UiMixin.methods.mouseoverElement.call(this, event);
      }
      if (this.canHover()) {
        this.$colibri.setHoveredNode({ id: footerId });
        event.preventDefault();
        event.stopImmediatePropagation();
        this.$store._vm.$emit('updateOverlays');
      }
    },
  },
  settings,
};
</script>
