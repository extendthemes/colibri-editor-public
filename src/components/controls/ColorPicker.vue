<template>
  <div
    class="position-relative">
    <el-popover
      ref="color-picker"
      :disabled="disabled"
      :popper-class="popupClasses"
      placement="bottom-start"
      trigger="click"
      @hide="onClosePopover"
      @show="onShowPopover">
      <div v-if="showColorPickerChildrenPopups">
        <div v-if="showColorScheme">
          <div class="h-row no-gutters align-items-end color-picker-header">
            <div class="h-col">
              <label class="color-picker-label">Current color scheme</label>
            </div>
            <div class="h-col-auto">
              <link-button @click="showColorPalette">MORE SCHEMES</link-button>
            </div>
          </div>
          <div class="color-picker-theme-colors-container ">
            <div class="color-picker-theme-colors-inner d-flex justify-content-center flex-wrap">
              <preview-color-box
                v-for="(item,index) in themeColorsArray"
                :color="item.value"
                :color-id="item.id"
                :position="index"
                :key="item.value + item.id"
                :show="showColorPickerChildrenPopups"
                :selected-color="computedThemeColorWithoutFilter"
                class="preview-color-box-container"
                @change="handleChangePreviewColor"/>
            </div>
          </div>
        </div>
        <variants-picker
          v-if="showColorScheme"
          :current-color="colorsVariantComputedColor"
          :base-color="computedThemeColorWithoutFilter"
          @change="handleChangeFilter"/>
        <div
          v-if="showColorScheme"
          class="color-picker-divider"/>
        <div class="popover-content">
          <div class="color-picker-header">
            <label class="color-picker-label">Custom color</label>
          </div>
          <sketch-picker
            ref="picker"
            :value="computedColor"
            :preset-colors="[]"
            class="color-picker"
            @input="handleChangeColorCustom"/>
          <div
            ref="transparentPicker"
            class="transparent-color-picker"
            title="Transparent"
            @click="emitColorDebounce('rgba(0,0,0,0)')"/>
        </div>
        <div class="color-picker-controls d-flex justify-content-end align-items-center">
          <span
            class="color-picker-cancel-button"
            @click="handleCancel">cancel</span>
          <el-button
            class="colibri-button-color--primary color-picker-save-button"
            @click="handleSave">
            SAVE
          </el-button>
        </div>
      </div>
    </el-popover>

    <sidebar-layout-control
      :class="onlyColorPickerClass.class"
      :use-separator="getLayoutData('useSeparator')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :control-spacing="getLayoutData('last.controlSpacing')">
      <label
        slot="label">{{ label }}</label>
      <reset-button
        v-if="onlyColorPickerClass.reset"
        slot="labelRight0"
        @click="handleReset('')"/>
      <div
        v-popover:color-picker
        ref="previewContainer"
        :slot="onlyColorPickerClass.label"
        class="">
        <color-picker-button
          :show-delete="showDelete"
          :color="computedColor"
          :size="previewSize"
          :custom-size="customSize"
          @delete="$emit('delete')"/>
      </div>
      <slot
        v-if="slotColorPicker"
        slot="labelRight2"
        name="slotColorPicker"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import { Sketch } from 'vue-color';
import PreviewColorBox from './color-picker/PreviewColorBox';
import HButton from './Button';
import tinycolor from 'tinycolor2';
import { evaluate } from '@/common/string-variables';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import CloseButton from '@/components/controls/CloseButton';
import ColorPickerButton from '@/components/controls/color-picker/ColorPickerButton';
import _ from '@/common/utils/lodash';
import ResetButton from '@/components/controls/ResetButton';
import { THEME_COLORS_ARRAY } from '@/store/constants';
import ChildCommunication from '@/common/mixins/communications/child-communication';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import LinkButton from '@/components/controls/LinkButton';
import VariantsPicker from './color-picker/VariantsPicker';
import {
  getThemeColorId,
  getThemeColor,
} from '@/common/string-variables/colors';
import SidebarButton from '@/components/controls/SidebarButton';

export default {
  name: 'HColorPicker',
  components: {
    SidebarButton,
    LinkButton,
    'sketch-picker': Sketch,
    PreviewColorBox,
    HButton,
    SidebarLayoutControl,
    CloseButton,
    ColorPickerButton,
    ResetButton,
    VariantsPicker,
  },
  mixins: [ChildCommunication, SidebarLayoutMixin],
  props: {
    label: {
      type: String,
      default: '',
    },
    slotColorPicker: {
      type: Boolean,
      default: false,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: { labelSpacing: 'large' },
        };
      },
    },
    onlyColorPicker: {
      type: Boolean,
      default: false,
    },
    value: {
      type: String,
    },
    showColorScheme: {
      type: Boolean,
      default: true,
    },
    previewSize: {
      type: String,
      default: 'small',
    },
    showReset: {
      type: Boolean,
      default: true,
    },
    showDelete: {},
    customSize: {
      type: Object,
      default() {
        return {
          value: '100',
          unit: '%',
        };
      },
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      color: this.getInitialColor(),
      showColorPickerChildrenPopups: false,

      sessionColor: null,
    };
  },
  computed: {
    popupClasses() {
      let classes = [
        'sidebar-popover-container',
        'color-picker-popover-container',
      ];
      if (!this.showColorPickerChildrenPopups) {
        classes.push('empty-color-picker');
      }

      return classes.join(' ');
    },
    onlyColorPickerClass() {
      if (this.onlyColorPicker) {
        return {
          reset: false,
          label: 'labelRight',
          class: ['only-color-picker'],
        };
      }
      return {
        class: [],
        reset: true,
        label: 'labelRight1',
      };
    },
    themeColorsArray() {
      return this.$store.getters[`site/${THEME_COLORS_ARRAY}`];
    },
    colorsVariantComputedColor() {
      if (this.color.isPreset) {
        return this.computedColor;
      }

      return this.computedColor;
    },
    computedColor() {
      if (!this.colorIsFromPreset(this.color.value)) {
        return this.color.value;
      }

      let computedColor = this.computeThemeColor();

      if (computedColor) {
        return computedColor;
      }
      return '';
    },
    themeColorWithoutFilter() {
      if (!this.color.isPreset) {
        return null;
      }

      let themeColorId = _.get(this.color, 'presetId');
      let themeColor = getThemeColor(themeColorId);
      return themeColor;
    },
    computedThemeColorWithoutFilter() {
      return evaluate(this.themeColorWithoutFilter, 'theme.colors');
    },
    colorPickerContainerStyle() {
      let style = {};

      if (
        this.previewSize === 'custom' &&
        _.get(this.customSize, 'unit') === '%'
      ) {
        style.display = 'block';
      } else {
        style.display = 'inline-block';
      }

      return style;
    },
    menuItems() {
      return this.$store.getters['ui/sidebarMenuItems'];
    },
  },
  watch: {
    value(newValue, oldValue) {
      this.updateColorObject(newValue);
    },
  },

  created() {
    this.emitColorDebounce = _.debounce(newColor => {
      this.setValue('', newColor);
    }, 50);
  },

  methods: {
    getInitialColor() {

      let isPreset = this.colorIsFromPreset(this.value);
      let presetId;
      if (isPreset) {
        presetId = getThemeColorId(this.value);
      } else {
        presetId = null;
      }

      let result = {
        isPreset,
        presetId,
        value: this.value ? this.value : '',
      };

      return result;
    },
    handleSave() {
      this.triggerClosePopover();
      this.sessionColor = null;
    },
    handleCancel() {
      this.updateColorOnCancel();
      this.triggerClosePopover();
    },
    updateColorOnCancel() {
      if (
        this.sessionColor &&
        typeof this.sessionColor === 'object' &&
        !_.isEqual(this.sessionColor, this.color)
      ) {
        this.color = this.sessionColor;
        this.emitColorDebounce(this.sessionColor.value);
      }
    },
    colorIsFromPreset(color) {
      if (color && !_.isEmpty(color) && color.indexOf('$') !== -1) {
        return true;
      }
      return false;
    },

    computeThemeColor() {
      let computedColor = evaluate(this.color.value, 'theme.colors');
      return computedColor;
    },

    handleChangeColorCustom(newValue) {
      let newColor = tinycolor(newValue.rgba).toRgbString();
      this.updateColorObject(newColor);

      this.emitColorDebounce(newColor);
    },
    handleChangeFilter(filter) {
      let themeColorId = _.get(this.color, 'presetId');
      let themeColorWithFilter = getThemeColor(themeColorId, filter);
      this.updateColorObject(themeColorWithFilter);
      this.emitColorDebounce(themeColorWithFilter);
    },
    formatThemeColorText(colorId, filter) {
      return getThemeColor(colorId, filter);
    },

    handleChangePreviewColor(newColor) {
      let colorId = newColor.id;
      let filter = newColor.filter;
      let formattedText = '';

      formattedText = this.formatThemeColorText(colorId, filter);

      this.updateColorObject(formattedText);

      this.emitColorDebounce(formattedText);
    },
    triggerClosePopover() {
      this.$refs.previewContainer.click();
    },
    onClosePopover() {
      this.sessionColor = null;
      this.showColorPickerChildrenPopups = false;
      this.updateColorObject(this.value);
    },
    updateColorObject(colorValue) {
      if (!colorValue) {
        colorValue = '';
      }
      let isPreset = this.colorIsFromPreset(colorValue);
      let presetId;
      if (isPreset) {
        presetId = getThemeColorId(colorValue);
      } else {
        presetId = null;
      }
      this.color = {
        isPreset,
        presetId,
        value: colorValue,
      };
    },

    onShowPopover() {
      this.sessionColor = this.color;
      this.showColorPickerChildrenPopups = true;

      this.$nextTick(() => {
        let picker = this.$refs.picker.$el,
          bottomFieldsHolder = picker.querySelector('.vc-sketch-field');
        bottomFieldsHolder.appendChild(this.$refs.transparentPicker);
      });
    },
    showColorPalette() {
      this.$store.dispatch('ui/showColorPalettePanel');
      this.triggerClosePopover();
    },
  },
};
</script>

<style scoped>
.only-color-picker >>> .h-col {
  display: none;
}
.only-color-picker >>> .h-label-right {
  margin-left: 0 !important;
  max-width: 100%;
  width: 100%;
}
.color-picker {
  box-shadow: none;
  padding: 0;
}

.color-picker-header {
  margin-bottom: 10px;
}
.reset-button {
  margin-left: 5px;
}

.color-picker-label {
  font-size: 13px;
  font-weight: 500;
}
.color-picker-divider {
  margin-top: 14px;
  border-bottom: 2px solid #e4e7ed;
  margin-bottom: 14px;
  margin-left: -10px;
  margin-right: -10px;
}
.color-picker-controls {
  padding-top: 10px;
}
.color-picker-save-button {
  width: 82px;
  padding-top: 9px;
  padding-bottom: 8px;
  font-size: 12px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  text-align: center;
}
.color-picker-cancel-button {
  cursor: pointer;
  margin-right: 32px;
  font-size: 13px;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: center;
  color: #4a4a4a;
}

.transparent-color-picker {
  width: 22px;
  box-shadow: inset 0 0 0 1px #ccc;
  height: 22px;
  position: relative;
  background: #fff;
  overflow: hidden;
  display: block;
  margin-top: 1px;
  cursor: pointer;
}

.transparent-color-picker::before {
  content: ' ';
  width: 2px;
  height: 40px;
  background: red;
  top: -2px;
  right: -3px;
  box-sizing: border-box;
  z-index: 1;
  position: absolute;
  transform: rotateZ(45deg);
  transform-origin: top;
}
</style>
