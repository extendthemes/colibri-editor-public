<template>
  <div
    :style="imageLayerStyle"
    :class="classes"
    :data-enabled="useParallaxScript + ''"
    data-colibri-component="parallax"/>
</template>

<script>
import _ from '@/common/utils/lodash';
import FeaturedImageBgMixin from './mixins/featured-image-bg';
import { getBackgroundImageCss } from '@/common/node-structure/styles/background/background';

export default {
  name: 'BackgroundImage',
  mixins: [FeaturedImageBgMixin],
  props: {
    layerOptions: {
      type: Array,
      default() {
        return {};
      },
      required: true,
    },
  },

  computed: {
    useParallaxScript() {
      return _.get(this.layerOptions, '[0].useParallax');
    },
    classes() {
      let classes = ['background-layer'];
      if (this.useParallaxScript) {
        classes.push('paraxify');
      }
      return classes.concat(this.featuredImgBgClasses);
    },
    imageLayerStyle() {
      let style = {};
      if (this.getSourceValue('type') !== 'image') {
        return style;
      }
      if (this.useParallaxScript) {
        let url = this.getSourceValue('url');
        style.backgroundImage = `url(${url})`;
      } else {
        let image = _.get(this.layerOptions, '[0]');
        style = getBackgroundImageCss(image);
      }
      return style;
    },
    featuredImgBgClasses() {
      if (this.getSourceValue('useFeaturedImg')) {
        return ['colibri-featured-img-bg'];
      }
      return [];
    },
  },
  watch: {
    imageLayerStyle(newValue, oldValue) {
      if (
        this.useParallaxScript &&
        window.jQuery(this.$el)['colibri.parallax']
      ) {
        window.jQuery(this.$el)['colibri.parallax']('restart');
      }
    },
  },
  beforeDestroy() {
    if (this.useParallaxScript && window.jQuery(this.$el)['colibri.parallax']) {
      window.jQuery(this.$el)['colibri.parallax']('stop');
    }
  },
  methods: {
    getSourceValue(path, defaultValue) {
      return _.get(this.layerOptions, `[0].source.${path}`, defaultValue);
    },
  },
};
</script>
