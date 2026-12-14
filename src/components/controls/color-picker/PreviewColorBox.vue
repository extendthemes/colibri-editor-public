<template>
  <div>
    <div
      class="preview-color-box d-flex align-items-center justify-content-center"
      @click="setColor">
      <div class="preview-color-box-inner d-flex align-items-center justify-content-center">
        <i
          v-if="colorIsActive"
          :style="checkIconStyle"
          class="el-icon-check check-icon"/>
        <div class="preview-color-box-layer preview-color-box-layer-container">
          <div
            :style="transparentLayerStyle"
            class="preview-color-box-layer"/>
          <div
            :style="backgroundColorStyle"
            class="preview-color-box-layer"/>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import transparentImg from '@/assets/images/transparent.png';
import tinycolor from 'tinycolor2';

export default {
  name: 'PreviewColorBox',
  props: {
    color: String,
    colorId: String | Number,
    show: Boolean,
    selectedColor: String,
  },
  computed: {
    transparentLayerStyle() {
      return {
        backgroundImage: `url(${transparentImg})`,
        zIndex: -2,
      };
    },
    backgroundColorStyle() {
      return {
        backgroundColor: this.color,
        zIndex: -1,
      };
    },
    checkIconStyle() {
      let iconColor = {};

      if (tinycolor(this.color).isDark()) {
        iconColor.color = 'white';
      } else {
        iconColor.color = 'black';
      }
      return iconColor;
    },
    colorIsActive() {
      return this.colorsAreEqual(this.color, this.selectedColor);
    },
  },
  methods: {
    setColor() {
      this.$emit('change', {
        id: this.colorId,
      });
    },
    colorsAreEqual(color1, color2) {
      let firstColor = tinycolor(color1);
      let secondColor = tinycolor(color2);

      if (!firstColor.isValid() || !secondColor.isValid()) {
        return false;
      }

      return firstColor.toRgbString() === secondColor.toRgbString();
    },
  },
};
</script>

<style scoped>
</style>
