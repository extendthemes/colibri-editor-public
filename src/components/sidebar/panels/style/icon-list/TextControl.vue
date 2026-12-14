<template>
  <div>
    <typography
      :value="getStyle('typography', {})"
      :layout-config="{last: {labelSpacing: 'large'}}"
      @change="setStyleFromChild('typography', $event)"/>


    <h-color-picker
      :value="getStyle('color', '')"
      label="Text Color"
      @change="setStyleFromChild('color', $event)"/>


    <h-color-picker
      v-if="showHover"
      :value="getStyle('color', '', hoverOptions)"
      label="Text Hover Color"
      @change="setStyleFromChild('color', $event, hoverOptions)"/>

    <slider-with-unit
      :value="getStyle('margin.left',{},{styledComponent: 'text'})"
      :min="offsetSizeSettings.min"
      :max="offsetSizeSettings.max"
      :step="offsetSizeSettings.step"
      :unit-options="iconList.dimensionsUnits"
      :label="'Text Indent '"
      :show-slider="showSlider"
      :layout-config="{last: {controlSpacing: 'none'}}"
      value-can-be-empty
      @change="setStyle('margin.left', $event,{styledComponent: 'text'})"
      @reset="handleReset('margin.left')"/>

  </div>
</template>

<script>
import iconList from '@/page-components/icon-list/style/icon-list';
import _ from '@/common/utils/lodash';
import HColorPicker from '@/components/controls/ColorPicker';
import Slider from '@/components/controls/Slider';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import Typography from '../TypographyPopup';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';

export default {
  name: 'TextControl',
  components: {
    Slider,
    HColorPicker,
    SidebarLayoutControl,
    SliderWithUnit,
    Typography,
  },
  extends: BasicStyleBasePanel,
  props: {
    value: Object,
    showSlider: {
      type: Boolean,
    },
    showHover: {
      type: Boolean,
      default: true,
    },
    default() {
      return {};
    },
  },

  data() {
    return {
      iconList,
    };
  },

  computed: {
    defaultSettings() {
      return {
        state: '',
        styledComponent: this.styledComponent,
        media: this.selectedMedia,
      };
    },

    styledComponent() {
      return _.get(this.panelState, 'styledComponent', '');
    },

    hoverOptions() {
      return _.merge({}, this.panelState, { state: 'hover' });
    },

    offsetSizeSettings() {
      return _.get(
        this.iconList,
        `offsetSizeOptions.${this.getStyle(
          'margin.left.unit',
          iconList.defaultValue.icon.width.unit,
        )}`,
      );
    },
  },
};
</script>
