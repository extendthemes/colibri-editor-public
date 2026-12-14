<template>
  <div
    :data-slide-duration="duration"
    :data-slide-speed="speed"
    :data-disabled="!isPreview"
    :class="['background-layer', {'colibri-slideshow': isPreview}]"
    data-colibri-component="slideshow">
    <div
      v-for="(slide, index) in slides"
      :key="slide.id"
      :ref="`slide${index}`"
      :style="getSlideStyle(slide, index)"
      class="slideshow-image"/>
  </div>
</template>

<script>
import { getSlideDefault } from '@/common/node-structure/styles/background/slideshow';
import _ from '@/common/utils/lodash';

export default {
  name: 'BackgroundSlideshow',
  components: {},
  props: {
    layerOptions: {
      type: Object,
      required: true,
    },
    isPreview: {
      default: true,
      type: Boolean,
    },
  },
  data() {
    return {
      activeImageIndex: null,
      nextImageIndex: null,
      savedInterval: null,
    };
  },
  computed: {
    speed() {
      return this.getValue('speed.value');
    },
    duration() {
      return this.getValue('duration.value');
    },
    dependencyValues() {
      let slideDuration = `${this.getValue('duration.value')}`;
      let slideSpeed = `${this.getValue('speed.value')}`;

      return {
        slideDuration: parseInt(slideDuration),
        slideSpeed: parseInt(slideSpeed),
      };
    },
    slides() {
      let slides = [];
      let slideDefault = getSlideDefault();
      if (!Array.isArray(this.layerOptions.slides)) {
        return slides;
      }
      this.layerOptions.slides.forEach((slide, index) => {
        slides[index] = _.defaultsDeep(slide, slideDefault);
      });

      return slides;
    },
  },
  watch: {
    dependencyValues(newValue, oldValue) {
      window.jQuery(this.$el)['colibri.slideshow']('updateData', newValue);
    },

    slides() {
      this.$nextTick(() => {
        clearInterval(this.savedInterval);
        this.removeIndexes();
        this.updateSlideshow();
        this.updateInterval();
      });
    },
  },
  updated() {},
  mounted() {
    this.$nextTick(() => {
      this.removeIndexes();
      this.updateSlideshow();
      this.updateInterval();
    });
  },
  beforeDestroy() {
    clearInterval(this.savedInterval);
  },
  methods: {
    getSlideStyle(slide, index) {
      let style = {
        backgroundImage: `url('${slide.url}')`,
      };

      if (index === this.activeImageIndex) {
        let slideDuration = `${this.getValue('duration.value')}${this.getValue(
          'duration.unit',
        )}`;
        let slideSpeed = `${this.getValue('speed.value')}${this.getValue(
          'speed.unit',
        )}`;
        let transitionDelay = `calc(${slideDuration} - ${slideSpeed})`;
        let transitionDuration = `${this.getValue(
          'speed.value',
        )}${this.getValue('speed.unit')}`;
        style = {
          ...style,
          visibility: 'visible',
          zIndex: 3,
          opacity: 0,
          transition: `opacity ${transitionDuration}`,
          transitionDelay,
        };
      }
      if (index === this.nextImageIndex) {
        style = {
          ...style,
          zIndex: 2,
        };
      }

      return style;
    },
    updateActiveIndex() {
      let currentIndex = this.activeImageIndex;

      if (currentIndex === null) {
        this.activeImageIndex = 0;
        return;
      }

      let newIndex = null;
      if (currentIndex === this.slides.length - 1) {
        newIndex = 0;
      } else {
        newIndex = currentIndex + 1;
      }

      this.activeImageIndex = newIndex;
    },
    updateNextItemIndex() {
      let nextImageIndex = this.nextImageIndex;

      if (nextImageIndex === null) {
        this.nextImageIndex = 1;
        return;
      }
      let newIndex = null;
      if (nextImageIndex === this.slides.length - 1) {
        newIndex = 0;
      } else {
        newIndex = nextImageIndex + 1;
      }

      this.nextImageIndex = newIndex;
    },
    getValue(path) {
      return _.get(this.layerOptions, path);
    },
    updateSlideshow() {
      this.updateActiveIndex();
      this.updateNextItemIndex();
    },
    updateInterval() {
      if (this.slides.length < 2) {
        this.removeIndexes();
        return;
      }

      let self = this;
      this.savedInterval = setInterval(() => {
        self.updateSlideshow();
      }, this.getValue('duration.value'));
    },
    removeIndexes() {
      this.activeImageIndex = null;
      this.nextImageIndex = null;
    },
  },
};
</script>
<style scoped>
</style>
