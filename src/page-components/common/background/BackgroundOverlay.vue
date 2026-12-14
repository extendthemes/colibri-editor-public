<template>
  <div
    v-if="layerOptions && layerOptions.enabled"
    class="overlay-layer">
    <div
      :style="overlayLayerComputedStyle"
      class="overlay-image-layer"/>
    <div
      v-if="showShape"
      :style="shapeLayerStyle"
      :class="shapeClass"/>
  </div>
</template>

<script>
import { getBackgroundGradientCss } from '@/common/node-structure/styles/background/image';
import { evaluate } from '@/common/string-variables';
import {
  properties as overlayProperties,
  getOverlayShapeStyle,
} from '@/common/node-structure/styles/background/overlay';

import { shapesValues } from '@/common/node-structure/styles/background/overlay/shapes';

import _ from '@/common/utils/lodash';
export default {
  name: 'BackgroundOverlay',
  props: {
    layerOptions: {
      type: Object,
      default() {
        return {};
      },
      required: true,
    },
  },
  computed: {
    overlayLayerComputedStyle() {
      return this.getOverlayLayerComputedStyle(this.layerOptions);
    },
    shapeClass() {
      let shape = ['shape-layer'];
      if (this.showShape) {
        shape.push('colibri-shape-' + _.get(this.layerOptions, 'shape.value'));
      }
      return shape;
    },
    showShape() {
      return (
        this.layerOptions &&
        _.get(this.layerOptions, 'shape.value') != shapesValues.NONE
      );
    },
    shapeLayerStyle() {
      if (!this.showShape) {
        return {};
      }
      return getOverlayShapeStyle(this.layerOptions, {
        isPreview: this.$parent.isPreview,
        shapesUrl: this.$app.$wp.data('shapes_url'),
      });
    },
  },
  methods: {
    getOverlayLayerComputedStyle(options) {
      let style = {};
      try {
        switch (options.type) {
          case 'color':
            let colorStyle = {
              backgroundColor: evaluate(options.color.value),
              opacity: options.color.opacity,
            };
            style = Object.assign({}, style, colorStyle);
            break;
          case 'gradient':
            let gradientStyle = {
              backgroundImage: getBackgroundGradientCss(options.gradient),
            };
            style = Object.assign({}, style, gradientStyle);
            break;
        }
      } catch (e) {}
      return style;
    },
  },
};
</script>
