<template>
  <div>
    <h-color-picker
      :value="getStyle('fill', '')"
      label="Icon Color"
      @change="setStyleFromChild('fill', $event)"/>

    <h-color-picker
      :value="getStyle('fill','', hoverOptions)"
      label="Icon Hover Color"
      @change="setStyleFromChild('fill', $event, hoverOptions)"/>

    <slider-with-unit
      :value="getStyle('width')"
      :min="offsetSizeSettings.min"
      :max="offsetSizeSettings.max"
      :step="offsetSizeSettings.step"
      :unit-options="iconList.dimensionsUnits"
      :label="'Size'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setIconStyle"/>

    <slider-with-unit
      :value="getStyle('padding.left')"
      :min="offsetSizeSettings.min"
      :max="offsetSizeSettings.max"
      :step="offsetSizeSettings.step"
      :unit-options="iconList.dimensionsUnits"
      :label="'Icon indent'"
      :show-slider="showSlider"
      :layout-config="{last: {controlSpacing: 'none'}}"
      value-can-be-empty
      @change="setStyle('padding.left', $event)"/>
  </div>
</template>

<script>
  import iconList from '@/page-components/icon-list/style/icon-list';
  import _ from '@/common/utils/lodash';
  import HColorPicker from '@/components/controls/ColorPicker';
  import Slider from '@/components/controls/Slider';
  import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
  import SliderWithUnit from '@/components/controls/SliderWithUnit';
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';

  export default {
    name: 'IconControl',
    components: {
      Slider,
      HColorPicker,
      SidebarLayoutControl,
      SliderWithUnit,
    },
  extends: BasicStyleBasePanel,
    props: {
      value: Object,
      showSlider: {
        type: Boolean,
      },
      squareItem: {
        type: Boolean,
      default: false,
      },
      default() {
        return {};
      },
      panelState: {},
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
        return _.merge({}, this.panelState, {state: 'hover'});
      },

      offsetSizeSettings() {
        return _.get(
          this.iconList,
          `offsetSizeOptions.${this.getStyle(
            'width.unit',
            iconList.defaultValue.icon.width.unit,
          )}`,
        );
      },


    },

    methods: {
      setIconStyle(value) {
        this.setStyle('width', value);
        if (this.squareItem) {
          this.setStyle('height', value);
        }
    },
  },
  };
</script>
