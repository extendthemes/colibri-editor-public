<template>
  <div
    v-if="shouldShowWrapper"
    class="background-wrapper">
    <div
      v-for="(media) in Object.keys(backgroundByMedia)"
      :key="media"
      :class="['background-layer', backgroundMediaClass[media]]">
      <component
        :is="backgroundComponentByMedia[media]"
        :layer-options="backgroundLayerOptionsByMedia[media]"
        :model-id="modelId"
        :media="media"
        :is-preview="isPreview"/>

      <background-overlay :layer-options="overlayOptionsByMedia[media]"/>
    </div>
  </div>
</template>

<script>
import BackgroundVideo from './BackgroundVideo';
import BackgroundOverlay from './BackgroundOverlay';
import BackgroundSlideshow from './BackgroundSlideshow';
import BackgroundImage from './BackgroundImage';
import Background from '@/common/node-structure/styles/background/background';
import _ from '@/common/utils/lodash';
import DataModifiers from '@/common/mixins/data-modifiers';
export default {
  name: 'BackgroundWrapper',
  components: {
    BackgroundVideo,
    BackgroundOverlay,
    BackgroundSlideshow,
    BackgroundImage,
  },
  mixins: [DataModifiers],
  props: {
    isPreview: {
      type: Boolean,
      default: false,
    },
    styleOptionsByMedia: {
      type: Object,
    },
    modelId: {},
  },

  computed: {
    defaultPathNode() {
      return this.modelId;
    },
    shouldShowWrapper() {
      return (
        !_.isEmpty(this.backgroundComponentByMedia) ||
        (!_.isEmpty(this.overlayOptionsByMedia) &&
          this.anyOverlayOptionIsEnabled)
      );
    },

    backgroundByMedia() {
      let backgroundByMedia = {};
      _.each(this.styleOptionsByMedia, (style, media) => {
        if (style) {
          backgroundByMedia[media] = _.merge(
            {},
            Background.default,
            style.background,
          );
        }
      });

      return backgroundByMedia;
    },

    backgroundComponentByMedia() {
      let backgroundComponentByMedia = {};
      _.each(this.backgroundByMedia, (background, media) => {
        let type = _.get(background, 'type');
        if (!type) {
          return;
        }

        if (!this.backgroundLayerIsEnabled(background, type)) {
          return;
        }

        let componentName = 'Background' + _.upperFirst(type);
        if (_.get(this.$options.components, componentName)) {
          backgroundComponentByMedia[media] = componentName;
          return;
        }
      });

      return backgroundComponentByMedia;
    },

    backgroundLayerOptionsByMedia() {
      let layerOptionsByMedia = {};
      _.each(this.backgroundByMedia, (background, media) => {
        let style = {};
        let type = _.get(background, 'type', false);
        if (!type) {
          return;
        }
        switch (type) {
          case 'image':
            style = this.backgroundByMedia[media].image;
            break;
          case 'video':
            style = this.backgroundByMedia[media].video;
            break;
          case 'slideshow':
            style = this.backgroundByMedia[media].slideshow;
            break;
        }
        layerOptionsByMedia[media] = style;
      });

      return layerOptionsByMedia;
    },
    backgroundMediaClass() {
      let classesByMedia = {};
      let self = this;
      _.each(this.backgroundByMedia, (background, media) => {
        const gridPrefix = self.mediasById[media].gridPrefix;
        classesByMedia[media] = `background-layer-media-container${
          gridPrefix ? '-' + gridPrefix : ''
        }`;
      });

      return classesByMedia;
    },

    overlayOptionsByMedia() {
      let overlayOptionsByMedia = {};
      let self = this;
      _.each(this.styleOptionsByMedia, (style, media) => {
        if (style) {
          overlayOptionsByMedia[media] = _.get(
            self.backgroundByMedia[media],
            'overlay',
            null,
          );
        }
      });
      return overlayOptionsByMedia;
    },
    anyOverlayOptionIsEnabled() {
      if (_.isEmpty(this.overlayOptionsByMedia)) {
        return false;
      }
      let overlayOptionIsEnabled = false;
      _.each(this.overlayOptionsByMedia, (overlayOptions, media) => {
        if (_.get(overlayOptions, 'enabled')) {
          overlayOptionIsEnabled = true;
        }
      });

      return overlayOptionIsEnabled;
    },
    mediasById() {
      return this.$store.getters['mediasById'];
    },
  },
  methods: {
    backgroundLayerIsEnabled(background, type) {
      switch (type) {
        case 'image':
          let bgImage = _.get(background, 'image.[0]', {});
          let forceBackgroundLayer = this.getSetting(
            'background.image.forceBackgroundLayer',
          );
          return bgImage.useParallax || forceBackgroundLayer;
        default:
          return true;
      }
    },
  },
};
</script>
<style scoped>
</style>
