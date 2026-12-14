<template>
  <div
    :class="[
      {'is-disabled': disabled},
      'preview-color-box',
      'd-flex',
      'align-items-center',
      'justify-content-center'
    ]"
    :style="previewContainerStyle">
    <div class="preview-color-box-inner d-flex align-items-center justify-content-center">
      <div class="preview-color-box-layer preview-color-box-layer-container">
        <div
          :style="transparentLayerStyle"
          class="preview-color-box-layer"/>
        <div
          :style="backgroundColorStyle"
          class="preview-color-box-layer"/>
        <div
          v-if="showDelete"
          :style="deleteIconStyle"
          class="preview-color-box-delete"
          @click="onDelete">
          &times;
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import transparentImg from '@/assets/images/transparent.png';
import tinycolor from 'tinycolor2';

export default {
  name: 'ColorPickerButton',
  props: {
    color: {},
    size: {
      type: String,
      default: 'small',
    },
    customSize: {},
    disabled: {
      type: Boolean,
      default: false,
    },
    showDelete: {
      type: Boolean,
      default: false,
    },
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
    deleteIconStyle() {
      let iconColor = {};
      let tColor = tinycolor(this.color);

      if (this.color && tColor.isDark()) {
        iconColor.color = 'white';
      } else {
        iconColor.color = 'black';
      }
      return iconColor;
    },
    previewContainerStyle() {
      let style = {};
      switch (this.size) {
        case 'small':
          style.width = '60px';
          break;
        case 'large':
          style.width = '104px';
          break;
        case 'custom':
          style.width = `${this.customSize.value}${this.customSize.unit}`;
      }

      return style;
    },
  },
  methods: {
    onDelete($event) {
      $event.stopImmediatePropagation();
      this.$emit('delete');
    },
  },
};
</script>
<style scoped lang="scss">
.preview-color-box {
  .preview-color-box-delete {
    display: none;
    position: absolute;
    top: 0;
    right: 5px;
    line-height: 1em;
    cursor: pointer;
  }
}
.preview-color-box:hover {
  .preview-color-box-delete {
    display: inline-block;
  }
}
</style>
