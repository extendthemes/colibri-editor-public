<template>
  <h-component class="d-block">
    <div :class="mappedClasses['frame-container-outer']">
      <link-wrapper
        v-bind="linkAttributes"
        class="image-link"
        @click="$event.preventDefault()">
        <h-component
          :root="false"
          :class="mappedClasses['frame-container']"
          name="frame-container">
          <h-component
            v-if="getGlobalValue('overlay.enabled', false )"
            :root="false"
            :class="mappedClasses['overlay']"
            name="overlay">
            <div class="overlay-layer">
              <div
                :style="overlayBackground"
                class="overlay-image-layer"/>
              <div
                v-if="showShape"
                :style="shapeLayerStyle"
                :class="shapeClass"/>
            </div>
          </h-component>
          <h-component
            :root="false"
            :src="imageUrl"
            :class="mappedClasses['image']"
            name="image"
            tag="img"/>
          <h-component
            :root="false"
            :class="mappedClasses['frame']"
            name="frameImage"/>
        </h-component>
        <h-component
          v-if="showCaption"
          :root="false"
          :class="classCaption"
          name="caption"
          tag="div">
          {{ getLocalProp('caption.text') }}
        </h-component>
      </link-wrapper>
    </div>
  </h-component>
</template>

<script>
import ComponentBase from '@/page-components/base/ComponentBase';
import HComponent from '@/page-components/base/Component';
import LinkWrapper from '@/page-components/common/LinkWrapper';
import imageConfig from '@/page-components/image/index';
import { imageDefaultStructure } from '@/page-components/image/data/defaults';
import { enqueueImage } from '@/page-components/image/store/image-queue';
import Background from '@/common/node-structure/styles/background/background';
import { getBackgroundGradientCss } from '@/common/node-structure/styles/background/image';
import { evaluate } from '@/common/string-variables';
import _ from '@/common/utils/lodash';
import styledComponents from './styled-components';
import { getOverlayShapeStyle } from '@/common/node-structure/styles/background/overlay';
import { shapesValues } from '@/common/node-structure/styles/background/overlay/shapes';

let background = Background.default;

const settings = {
  styledComponents,
  nodeStructure: imageDefaultStructure,
};

export default {
  name: 'HopImage',
  block: 'image',
  components: {
    LinkWrapper,
    HComponent,
  },
  extends: ComponentBase,

  computed: {
    shapeClass() {
      let shape = ['shape-layer'];
      if (this.showShape) {
        shape.push(
          'colibri-shape-' +
            _.get(this.getGlobalValue('overlay'), 'shape.value'),
        );
      }
      return shape;
    },
    shapeLayerStyle() {
      if (!this.showShape) {
        return {};
      }
      return getOverlayShapeStyle(this.getGlobalValue('overlay'));
    },
    showShape() {
      let overlay = this.getGlobalValue('overlay');
      return overlay && _.get(overlay, 'shape.value') != shapesValues.NONE;
    },
    globalData() {
      let globalData = this.getStyle(
        'background',
        {},
        { media: 'desktop', styledComponent: 'overlay' },
      );
      let mergedGlobalData = _.merge({}, background, globalData);
      return mergedGlobalData;
    },
    overlayBackground() {
      return this.getOverlayLayerComputedStyle(this.getGlobalValue('overlay'));
    },
    mappedClasses() {
      return {
        overlay: this.b('overlay'),
        image: this.imageClass,
        'frame-container': this.b('frame-container'),
        'frame-container-outer': this.b('frame-container-outer'),
        frame: this.b('frame', {
          shadow: this.getProp('showFrameShadow'),
        })
          .split(' ')
          .concat(this.frameClasses),
      };
    },
    frameClasses() {
      let classes = [];
      if (!this.getProp('enabledFrameOption', '', { media: 'desktop' })) {
        classes.push('h-hide-lg');
      }
      if (!this.getProp('enabledFrameOption', '', { media: 'tablet' })) {
        classes.push('h-hide-md');
      }
      if (!this.getProp('enabledFrameOption', '', { media: 'mobile' })) {
        classes.push('h-hide-sm');
      }
      return classes;
    },

    imageId() {
      return this.getLocalProp('imageId');
    },
    imageUrl() {
      let url = this.getLocalProp('url');
      if (!url) {
        url = imageConfig.placeholder;
      }
      return url;
    },
    imageClass() {
      return this.imageIdClasses;
    },
    imageIdClasses() {
      let classes = [];
      let size = this.getLocalProp('size');
      if (!size) {
        classes.push(`wp-image-${this.getLocalProp('imageId')}`);
      }
      return classes;
    },
    classCaption() {
      let classCaption = [];
      return classCaption;
    },
    showCaption() {
      if (
        this.getLocalProp('caption.text') === '' ||
        !this.getLocalProp('showCaption')
      ) {
        return false;
      } else {
        return true;
      }
    },
  },

  watch: {
    imageId: {
      handler(id) {
        if (!this.isPreview) {
          enqueueImage(id);
        }
      },
      immediate: true,
    },
  },
  methods: {
    getShapeLayerStyle(options) {
      let style = {};

      try {
        style.backgroundImage = `url(${options.shape.img})`;

        if (options.shape.isTile) {
          style.backgroundPosition = 'top left';
          style.backgroundRepeat = 'repeat';
        } else {
          style.backgroundPosition = 'center center';
          style.backgroundSize = 'cover';
          style.backgroundRepeat = 'no-repeat';
        }

        style.filter = `invert(${options.light}%)`;
      } catch (e) {}
      return style;
    },
    getGlobalValue(path, defaultValue) {
      return _.get(this.globalData, path, defaultValue);
    },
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
  settings,
};
</script>
