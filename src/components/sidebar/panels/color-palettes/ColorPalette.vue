<template>
  <div class="color-picker-theme-colors-container color-palette-container">
    <div class="color-picker-theme-colors-inner d-flex justify-content-start flex-wrap">
      <div
        v-for="(color,index) in palette"
        :key="color.id"
        class="preview-color-box-container">
        <h-color-picker
          v-if="useColorPicker"
          :show-color-scheme="false"
          :value="color.value"
          :show-delete="showPaletteDelete(color.id)"
          :show-reset="false"
          :only-color-picker="true"
          :ref="`colorPicker${index}`"
          :layout-config="{last: {labelSpacing: 'medium'}}"
          :custom-size="{value: '100', unit: '%'}"
          preview-size="custom"
          @change="updateColorValue($event, color.id)"
          @delete="$emit('delete', color.id)"/>
        <color-picker-button
          v-if="!useColorPicker"
          :color="color.value"
          :custom-size="{value: '100', unit: '%'}"
          :disabled="disabled"
          :show-delete="showPaletteDelete(color.id)"
          size="custom"
          @delete="$emit('delete', index)"/>
      </div>
      <slot/>
    </div>
  </div>
</template>

<script>
import PreviewColorBox from '@/components/controls/color-picker/PreviewColorBox';
import HColorPicker from '@/components/controls/ColorPicker';
import ColorPickerButton from '@/components/controls/color-picker/ColorPickerButton';
import { BASE_COLORS_IDS } from '@/store/constants';

export default {
  name: 'ColorPalettes',
  components: {
    PreviewColorBox,
    HColorPicker,
    ColorPickerButton,
  },
  props: {
    palette: {},
    disabled: {},
    useColorPicker: {
      type: Boolean,
      default: false,
    },
    addNewColorEventToken: {},
    showDelete: {},
  },
  computed: {
    baseColorsIds() {
      return Object.values(BASE_COLORS_IDS);
    },
  },
  watch: {
    addNewColorEventToken(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.openNewColorPicker();
      }
    },
  },
  methods: {
    showPaletteDelete(id) {

      let idAsNumber = Number(id);
      let isBaseColor = !this.baseColorsIds.includes(idAsNumber);

      return this.showDelete && isBaseColor;
    },
    updateColorValue(color, id) {
      this.$emit('change', {
        color: color.value,
        id,
      });
    },
    openNewColorPicker() {
      if (!Array.isArray(this.palette)) {
        return;
      }
      let lastElementIndex = this.palette.length - 1;

      this.$refs[
        `colorPicker${lastElementIndex}`
      ][0].$refs.previewContainer.click();
    },
  },
};
</script>
<style>
</style>
