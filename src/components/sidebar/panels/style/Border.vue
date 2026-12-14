<template>
  <div>
    <sidebar-layout-control
      v-if="showType"
      label-spacing="large">
      <label slot="label">{{ labelBorderType }}</label>
      <select-control-old
        slot="labelRight"
        :value="borderStyle"
        :items="borderConfig.styles"
        @change="handleChangeProperty('style', $event)"/>
      <reset-button
        slot="labelRight1"
        @click="handleReset('')"/>
    </sidebar-layout-control>
    <div v-if="(borderStyle!=='none')">
      <sides-control
        v-if="showControl && !showWidthAsSlider"
        :value="borderSides"
        :value-can-be-empty="false"
        :units="borderConfig.units"
        :units-options="borderConfig.unitsOptions"
        :label="labelBorderSize"
        @change="handleChangeBorderWidth"
        @reset="handleResetBorderWidth"/>
      <sidebar-layout-control v-if="showControl && showWidthAsSlider">
        <label slot="label">{{ labelBorderSize }}</label>
        <slider-control
          slot="control"
          :value-can-be-empty="true"
          :show-input="true"
          v-bind="widthSliderConfig"
          :value="getValue('top.width.value')"
          @change="handleChangeBorderWidthSlider"/>
      </sidebar-layout-control>
      <h-color-picker
        v-if="showColor"
        :value="borderColor"
        :label="labelBorderColor"
        @change="setValue('top.color', $event, true);
                 setValue('bottom.color', $event,true);
                 setValue('right.color', $event, true);
                 setValue('left.color', $event,true)"/>
      <slot name="extraColor"/>
      <h-color-picker
        v-if="showHoverColor==='true'"
        :value="borderHoverColor"
        label="Hover Color"
        @change="setStyleFromChild('border.top.color', $event, {
                   styledComponent: pathHoverColor,
                   state: 'hover'});
                 setStyleFromChild('border.bottom.color', $event, {
                   styledComponent: pathHoverColor,
                   state: 'hover'});
                 setStyleFromChild('border.left.color', $event, {
                   styledComponent: pathHoverColor,
                   state: 'hover' });
                 setStyleFromChild('border.right.color', $event, {
                   styledComponent: pathHoverColor,
                   state: 'hover'});"/>
    </div>
    <sides-control
      v-if="showBorderRadius && !showRadiusAsSlider"
      :value="borderRadiusSides"
      :units="borderConfig.units"
      :units-options="borderConfig.unitsOptions"
      :sides="borderRadiusSidesConfig"
      :layout-config="{last: {controlSpacing: 'none'}}"
      label="Border radius"
      @change="handleChangeBorderRadius"
      @reset="handleResetBorderRadius"/>
    <sidebar-layout-control
      v-if="showBorderRadius && showRadiusAsSlider"
      control-spacing="none">
      <label slot="label">Border radius</label>
      <slider-control
        slot="control"
        :value-can-be-empty="true"
        :show-input="true"
        v-bind="radiusSliderConfig"
        :value="getValue('top.radius.left.value')"
        @change="handleChangeBorderRadiusSlider"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import SidesControl from '@/components/controls/SidesControl';
import borderConfig from '@/common/node-structure/styles/border';
import RootCommunicationMixin from '@/common/mixins/communications/root-communication';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import HColorPicker from '@/components/controls/ColorPicker';
import BasePanel from '@/components/sidebar/panels/BasePanel';
import SliderControl from '@/components/controls/Slider';
import ResetButton from '@/components/controls/ResetButton';
let borderRadiusSidesConfig = [
  {
    label: 'TL',
    name: 'topLeft',
    path: 'top.radius.left',
    tooltip: 'Top-Left',
  },
  {
    label: 'TR',
    name: 'topRight',
    path: 'top.radius.right',
    tooltip: 'Top-Right',
  },
  {
    label: 'BL',
    name: 'bottomLeft',
    path: 'bottom.radius.left',
    tooltip: 'Bottom-Left',
  },
  {
    label: 'BR',
    name: 'bottomRight',
    path: 'bottom.radius.right',
    tooltip: 'Bottom-Right',
  },
];

export default {
  name: 'Border',
  components: {
    ResetButton,
    SidesControl,
    SidebarLayoutControl,
    SelectControlOld,
    HColorPicker,
    SliderControl,
  },
  extends: BasePanel,
  mixins: [RootCommunicationMixin],
  props: {
    value: Object,
    showBorderRadius: {
      type: Boolean,
      default: true,
    },
    labelBorderColor: {
      type: String,
      default: 'Color',
    },
    labelBorderType: {
      type: String,
      default: 'Border type',
    },
    labelBorderSize: {
      type: String,
      default: 'Border',
    },
    showHoverColor: {
      type: String,
      default: 'false',
    },
    showColor: {
      type: Boolean,
      default: true,
    },
    pathHoverColor: {
      type: String,
      default: '',
    },
    hideOnNone: {
      type: Boolean,
      default: false,
    },
    showControl: {
      type: Boolean,
      default: true,
    },
    showType: {
      type: Boolean,
      default: true,
    },
    showWidthAsSlider: {
      type: Boolean,
      default: false,
    },
    widthSliderConfig: {
      type: Object,
      default() {
        return {};
      },
    },
    showRadiusAsSlider: {
      type: Boolean,
      default: false,
    },
    radiusSliderConfig: {
      type: Object,
      default() {
        return { min: 0, max: 100, step: 1 };
      },
    },
    default() {
      return {};
    },
  },
  data() {
    return {
      borderConfig,
      borderRadiusSidesConfig,
      borderDefault: borderConfig.default,
    };
  },
  computed: {
    val() {
      return _.merge({}, borderConfig.default, this.value);
    },
    sides() {
      return this.val;
    },
    borderStyle() {
      return this.getValue('top.style');
    },
    borderColor() {
      return this.getValue('top.color');
    },
    borderHoverColor() {
      return this.getStyle('border.top.color', '', {
        styledComponent: this.pathHoverColor,
        state: 'hover',
      });
    },
    borderSides() {
      let borderSides = {};
      _.each(this.val, (sideValue, sideName) => {
        borderSides[sideName] = sideValue.width;
      });

      return borderSides;
    },
    borderRadiusSides() {
      let borderRadiusSides = {};
      _.each(borderRadiusSidesConfig, (sideValue, sideIndex) => {
        borderRadiusSides[sideValue.name] = this.getValue(sideValue.path);
      });

      return borderRadiusSides;
    },
  },
  methods: {
    getValue(path) {
      return _.get(this.val, path);
    },

    handleChangeProperty(property, newStyleValue) {
      let border = {};

      _.each(this.sides, (sideValue, sideName) => {
        _.set(border, `[${sideName}][${property}]`, newStyleValue);
      });

      this.setValue('', border);
    },

    handleChangeBorderWidth(borderWidth) {
      let border = {};

      _.each(this.sides, (sideValue, sideName) => {
        _.set(border, `[${sideName}].width`, borderWidth[sideName]);
      });

      this.setValue('', border);
    },
    handleChangeBorderWidthSlider(value) {
      let borderCopy = {};
      _.each(this.sides, (sideValue, sideName) => {
        _.set(borderCopy, `[${sideName}].width.value`, value);
      });
      this.setValue('', borderCopy);
    },
    handleChangeBorderRadius(borderRadius) {
      let border = {};
      _.each(this.borderRadiusSidesConfig, (sideValue, index) => {
        let sidePath = sideValue.path;
        _.set(border, sidePath, borderRadius[sideValue.name]);
      });

      this.setValue('', border);
    },
    handleChangeBorderRadiusSlider(value) {
      let border = {};

      _.each(this.borderRadiusSidesConfig, (sideValue, index) => {
        let sidePath = sideValue.path;
        _.set(border, `${sidePath}.value`, value);
      });

      this.setValue('', border);
    },
    handleResetBorderWidth() {
      let border = {};
      let borderDefault = _.cloneDeep(this.borderDefault);
      _.each(borderDefault, (sideValue, sideName) => {
        _.set(border, [sideName, 'width'], borderDefault[sideName].width);
      });

      this.setValue('', border);
    },
    handleResetBorderRadius() {
      let border = {};
      let borderDefault = _.cloneDeep(this.borderDefault);
      _.each(borderRadiusSidesConfig, (sideValue, sideName) => {
        let sidePath = sideValue.path;
        let radiusDefaultValue = _.get(borderDefault, sidePath);
        _.set(border, sidePath, radiusDefaultValue);
      });

      this.setValue('', border);
    },
  },
};
</script>
