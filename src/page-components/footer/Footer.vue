<template>
  <h-component
    :runtime-components="[script.name]"
    :class="containerClasses"
    :data-enabled="useFooterParallax + ''">
    <slot/>
  </h-component>
</template>

<script>
import HComponent from '@/page-components/base/Component';
import ComponentBase from '@/page-components/base/ComponentBase';
import { STYLE_TAB_ITEMS } from '@/common/node-structure/settings';
import ParallaxScriptMixin from './mixins/parallax-script';
import _ from '@/common/utils/lodash';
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
  styleTabItems,
  background: {
    showOverlayOptions: true,
    image: {
      featuredImage: {
        show: true,
      },
    },
  },
};

export default {
  name: 'HopFooter',
  components: { HComponent },
  extends: ComponentBase,
  mixins: [ParallaxScriptMixin, FeaturedImageBgMixin, FooterParallaxClasses],
  ui: {
    menuComponent: false,
  },
  computed: {
    containerClasses() {
      let classes = ['page-footer'];
      if (!this.isPreview && this.footerUseFooterParallax) {
        classes.push(this.footerParallaxClasses.footer);
      }
      return classes.concat(this.featuredImgBgClasses);
    },
  },
  watch: {
    model: {
      immediate: true,
      handler(newValue, oldValue) {
        if (!oldValue) {
          this.$nextTick(() => {
            this.resetComponent(this.script.name, this.runtimeComponents);
          });
        }
      },
    },
    featuredImgBgClasses(value, oldValue) {
      if (!_.isEqual(value, oldValue) && this.useFooterParallax) {
        this.resetComponent(this.script.name, this.runtimeComponents);
      }
    },
  },
  settings,
};
</script>

<style scoped>
</style>
