<template>
  <div
    v-if="layerOptions"
    class="background-layer">
    <div
      ref="videoBg"
      :id="videoWrapperId"
      :style="videoWrapperComputedStyle"
      :data-video="videoSource"
      :data-poster="videoPoster"
      :data-mime-type="mimeType"
      :data-position-x="position.x"
      :data-position-y="position.y"
      data-colibri-component="video-background"
      class="cp-video-bg background-layer colibri-video-background"/>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
export default {
  name: 'BackgroundVideo',
  props: {
    layerOptions: {
      type: Object,
      default: () => {
        return {};
      },
    },
    modelId: {},
    media: {},
    isPreview: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    videoWrapperId() {
      return `background-video-${this.modelId}-${this.media}`;
    },
    videoSource() {
      let url = null;
      switch (this.getValue('videoType')) {
        case 'internal':
          url = this.getValue('internalUrl');
          break;
        case 'external':
          url = this.getValue('externalUrl');
          break;
      }

      return url;
    },

    videoPoster() {
      return _.get(this.layerOptions, 'poster.url', '');
    },
    videoWrapperComputedStyle() {
      return {
        backgroundImage: `url(${this.videoPoster})`,
      };
    },
    mimeType() {
      let mimeType = '';
      switch (this.getValue('videoType')) {
        case 'internal':
          mimeType = this.getValue('internalVideoMime');
          break;
        case 'external':
          mimeType = 'video/x-youtube';
          break;
      }
      return mimeType;
    },

    position() {
      let position = this.getValue('position');
      return {
        x: parseFloat(position.x).toFixed(4),
        y: parseFloat(position.y).toFixed(4),
      };
    },
  },
  watch: {
    layerOptions(newValue, oldValue) {
      if (JSON.stringify(newValue) !== JSON.stringify(oldValue)) {
        this.updateVideoScript();
      }
    },
  },
  mounted() {
    if (!this.isPreview) {
      this.updateVideoScript();
    }
  },
  beforeDestroy() {
    if (!this.isPreview) {
      this.destroyVideoScript();
    }
  },
  updated() {},
  methods: {
    getValue(path) {
      return _.get(this.layerOptions, path);
    },
    updateVideoScript() {
      let id = this.videoWrapperId;
      let mimeType = this.mimeType;

      let settings = {
        video: this.videoSource,
        posterUrl: this.videoPoster,
        positionX: this.position.x,
        positionY: this.position.y,
        mimeType,
      };

      if (!this.isPreview) {
        window
          .jQuery(this.$refs.videoBg)
          ['colibri.video-background']('updateData', settings);
      }
    },
    destroyVideoScript() {
      if (!this.isPreview) {
        window.jQuery(this.$refs.videoBg)['colibri.video-background']('stop');
      }
    },
  },
};
</script>
