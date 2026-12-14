<template>
  <h-component :class="containerClasses">
    <slot/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import FeaturedImageBgMixin from '@/page-components/common/background/mixins/featured-image-bg';

const styleTabItems = [
  STYLE_TAB_ITEMS.background,
  STYLE_TAB_ITEMS.spacing,
  STYLE_TAB_ITEMS.border,
  STYLE_TAB_ITEMS.boxShadow,
];
const settings = {
  isLayout: true,
  background: {
    showOverlayOptions: true,
    image: {
      featuredImage: {
        show: true,
      },
    },
  },
  styleTabItems,
};
export default {
  name: 'HopContent',
  components: { HComponent },
  extends: ComponentBase,
  mixins: [FeaturedImageBgMixin],
  computed: {
    containerClasses() {
      return [this.featuredImgBgClasses];
    },
  },
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
