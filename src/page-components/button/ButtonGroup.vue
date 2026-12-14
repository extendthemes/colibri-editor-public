<template>
  <h-component
    :class="[prefixClasses('x-container')]"
    tag="div">
    <h-component
      :root="false"
      :class="[prefixClasses('x-container-inner'), styleToClass('group')]"
      name="spacing">
      <slot/>
    </h-component>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import { defaultNodeStructure } from '@/common/node-structure';
import { prefixClasses } from '@/common/node-structure/utils/style';
import { LinkSpacingMixin } from '@/page-components/link/mixins/spacing';
import { DELETE_NODE } from '@/store/constants';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';

const styledComponents = [
  {
    value: 'spacing',
    name: 'spacing',
    selector: `> .${prefixClasses('x-container-inner')} > *`,
    internal: true,
  },
  {
    value: '',
    name: 'default',
    internal: true,
    default: true,
  },
];

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];

const nodeStructure = defaultNodeStructure({});

let settings = {
  nodeStructure,
  styleTabItems,
  styledComponents,
};

export default {
  name: 'HopButtonGroup',
  components: {
    HComponent,
  },
  extends: ComponentBase,
  mixins: [LinkSpacingMixin],
  computed: {
    dynamicStyles() {
      return this.dynamicSpacing();
    },
    numberOfChildren() {
      return this.model.children.length;
    },
  },
  watch: {
    numberOfChildren(newValue) {
      if (newValue === '0' || newValue === 0) {
        this.$store.dispatch(`page/${DELETE_NODE}`, {
          id: this.model.id,
        });
      }
    },
  },
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>

<style scoped>
</style>
