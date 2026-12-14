<template>
  <div
    v-if="showSlider"
    class="vc-slider">
    <div class="vc-slider-swatches">
      <div
        v-for="(color, index) in colorVariants"
        :data-index="index"
        :key="color"
        class="vc-slider-swatch"
        @click="handleVariantPicked(color, index)">
        <i
          v-if="colorIsActive(color)"
          :style="checkIconStyle(color)"
          class="el-icon-check check-icon swatch-check-icon"/>
        <div
          :style="{background: `${color}`}"

          :class="swatchPickerClasses(color)"/>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getMonochromaticColors,
  getHsvFilterOnColor,
} from '@/common/helpers/color';
import tinyColor2 from 'tinycolor2';
import _ from '@/common/utils/lodash';
export default {
  name: 'VariantsPicker',
  props: {
    currentColor: {},
    baseColor: {},
  },
  computed: {
    showSlider() {
      if (this.baseColor) {
        return true;
      }
      return false;
    },
    colorVariants() {
      let baseColor = this.baseColor;
      let monochromatic = getMonochromaticColors(baseColor);
      let result = monochromatic.map(element => {
        return element.toRgbString();
      });

      return result;
    },
  },
  methods: {
    swatchPickerClasses(color) {
      let classes = ['vc-slider-swatch-picker'];
      if (this.colorIsActive(color)) {
        classes.push('vc-active');
      }
      return classes;
    },
    colorIsActive(color) {
      return tinyColor2.equals(color, this.currentColor);
    },
    checkIconStyle(color) {
      let iconColor = {};
      if (tinyColor2(color).isDark()) {
        iconColor.color = 'white';
      } else {
        iconColor.color = 'black';
      }
      return iconColor;
    },
    handleVariantPicked(color, position) {
      let colorHsv = tinyColor2(color).toHsv();
      let colorV = colorHsv.v;
      let filter = getHsvFilterOnColor(position);
      let filterName = _.get(filter, 'label', null);
      let variantIsThemeColor = tinyColor2.equals(color, this.baseColor);

      if (variantIsThemeColor) {
        filterName = null;
      }
      this.$emit('change', filterName);
    },
  },
};
</script>

<style scoped>
.vc-slider {
  position: relative;
  width: 100%;
}
.vc-slider-hue-warp {
  height: 12px;
  position: relative;
}
.vc-slider-hue-warp .vc-hue-picker {
  width: 14px;
  height: 14px;
  border-radius: 6px;
  transform: translate(-7px, -2px);
  background-color: rgb(248, 248, 248);
  box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.37);
}
.vc-slider-swatches {
  display: flex;
  margin-top: 20px;
}
.vc-slider-swatch {
  margin-right: 1px;
  flex: 1;
  width: 20%;
  position: relative;
}
.vc-slider-swatch:first-child {
  margin-right: 1px;
}
.vc-slider-swatch:first-child .vc-slider-swatch-picker {
  border-radius: 2px 0px 0px 2px;
}
.vc-slider-swatch:last-child {
  margin-right: 0;
}
.vc-slider-swatch:last-child .vc-slider-swatch-picker {
  border-radius: 0px 2px 2px 0px;
}
.vc-slider-swatch-picker {
  cursor: pointer;
  height: 12px;
}
.vc-slider-swatch-picker.vc-active,
.vc-slider-swatch-picker:hover {
  transform: scaleY(1.8);
  border-radius: 3.6px/2px;
}
.vc-slider-swatch-picker--active {
  transform: scaleY(1.8);
  border-radius: 3.6px/2px;
}
.vc-slider .vc-slider-swatches .swatch-check-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
</style>
