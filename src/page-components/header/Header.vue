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
import FooterParallaxClasses from '@/page-components/footer/mixins/footer-parallax-classes';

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
  name: 'HopHeader',
  components: { HComponent },
  extends: ComponentBase,
  mixins: [FeaturedImageBgMixin, FooterParallaxClasses],
  computed: {
    containerClasses() {
      let classes = ['page-header'];
      if (!this.isPreview && this.footerUseFooterParallax) {
        classes.push(this.footerParallaxClasses.header);
      }
      return classes.concat(this.featuredImgBgClasses);
    },
  },
  presets: true,
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
