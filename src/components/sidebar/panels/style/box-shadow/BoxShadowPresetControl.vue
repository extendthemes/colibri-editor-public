<template>
  <div class="box-shadow-preset__container">
    <VuePerfectScrollbar class="box-shadow-preset__scroll-area">
      <div
        v-for="(preset, index) in presets"
        :key="index"
        class="box-shadow-preset__item">
        <div
          :style="getInnerPresetStyle(preset)"
          :class="getInnerClasses(preset)"
          @click="selectPreset(preset)">
          “Lorem ipsum dolor sit amet, at mei dolore tritani repudiandae. In his nemore temporibus”
        </div>
      </div>
    </VuePerfectScrollbar>
</div></template>

<script>
import { LAYERS_PRESETS } from '@/components/sidebar/panels/style/box-shadow/index';
import ChildCommunication from '@/common/mixins/communications/child-communication';
import VuePerfectScrollbar from 'vue-perfect-scrollbar';
export default {
  name: 'BoxShadowPresetControl',
  components: {
    VuePerfectScrollbar,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      LAYERS_PRESETS,
    };
  },
  computed: {
    presets() {
      return LAYERS_PRESETS.map(layerPreset => layerPreset[0]);
    },
  },
  methods: {
    selectPreset(preset) {
      this.$emit('change', preset);
    },
    getInnerClasses(preset) {
      let classes = ['box-shadow-preset__item__inner'];
      if (_.isEqual(this.value, preset)) {
        classes.push('box-shadow-preset__item__inner--active');
      }
      return classes;
    },
    getInnerPresetStyle(boxShadow) {
      let computedStyle = {};
      computedStyle.boxShadow = `${boxShadow.x}px ${boxShadow.y}px ${
        boxShadow.blur
      }px ${boxShadow.spread}px ${boxShadow.color} ${boxShadow.inset}`;
      return computedStyle;
    },
  },
};
</script>
<style lang="scss">
.box-shadow-preset {
  &__container {
    background-color: #f9fafb;
  }
  &__scroll-area {
    position: relative;
    height: 475px;
    display: flex;
    flex-wrap: wrap;
  }
  &__item {
    flex-basis: 50%;
    flex-grow: 0;

    &__inner {
      cursor: pointer;
      background-color: white;
      padding: 10px;
      margin: 25px;
      min-height: 100px;
      display: flex;
      align-items: center;
      border: 1px solid #f9fafb;
      border-radius: 10px;
      &:hover,
      &.box-shadow-preset__item__inner--active {
        background: $theme-controls-primary-color-background;
        border-color: $theme-controls-primary-color;
        color: $theme-controls-primary-color;
      }
    }
  }
}
</style>
