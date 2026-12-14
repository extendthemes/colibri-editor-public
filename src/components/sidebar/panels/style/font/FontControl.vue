<template>
  <div>

    <sidebar-layout-control label-spacing="extraLarge">
      <label slot="label">Font family</label>
      <font-select
        slot="labelRight"
        :value="getValue('family')"
        @change="handleChangeFamily($event)"/>
    </sidebar-layout-control>

    <sidebar-layout-control label-spacing="extraLarge">
      <label slot="label">Weight</label>
      <select-control-old
        slot="labelRight"
        :value="getValue('weight')"
        :items="fontWeights"
        @change="setValue('weight', $event)"/>
    </sidebar-layout-control>
    <h-color-picker
      v-if="showColor"
      :value="getValue('color')"
      label="Color"
      @change="setValue('color', $event,true)"/>
    <slider-with-unit
      v-if="showSize"
      :value="getValue('size')"
      :min="sizeControlUnitsSettings.min"
      :max="sizeControlUnitsSettings.max"
      :step="sizeControlUnitsSettings.step"
      :unit-options="sizeUnits"
      :label="'Size'"
      :export-all-data="true"
      :show-slider="popoverOpened"
      :use-media="true"
      :value-can-be-empty="true"
      @change="setValue('size', $event, true)"
      @reset="handleReset('size')"/>
    <sidebar-layout-control label-spacing="medium">
      <label slot="label">Transform</label>
      <select-control-old
        slot="labelRight"
        :value="getValue('transform')"
        :items="transformOptions"
        @change="setValue('transform', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control label-spacing="medium">
      <label slot="label">Style</label>
      <select-control-old
        slot="labelRight"
        :value="getValue('style')"
        :items="styleOptions"
        @change="setValue('style', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control 
      v-if="showTextDecoration" 
      label-spacing="extraLarge">
      <label slot="label">Decoration</label>
      <select-control-old
        slot="labelRight"
        :value="getValue('decoration')"
        :items="decorationOptions"
        @change="setValue('decoration', $event)"/>
    </sidebar-layout-control>


    <slider-with-unit
      v-if="showLineHeight"
      :value="getValue('lineHeight')"
      :min="lineHeightControlUnitsSettings.min"
      :max="lineHeightControlUnitsSettings.max"
      :step="lineHeightControlUnitsSettings.step"
      :unit-options="lineHeightUnits"
      :label="'Line-Height'"
      :show-slider="popoverOpened"
      :use-media="true"
      :export-all-data="true"
      :value-can-be-empty="true"
      @change="setValue('lineHeight', $event, true)"
      @reset="handleReset('lineHeight')"/>


    <slider-with-unit
      :value="getValue('letterSpacing')"
      :min="letterSpacingControlUnitsSettings.min"
      :max="letterSpacingControlUnitsSettings.max"
      :step="letterSpacingControlUnitsSettings.step"
      :unit-options="letterSpacingUnits"
      :label="'Letter Spacing'"
      :export-all-data="true"
      :show-slider="popoverOpened"
      :use-media="true"
      :value-can-be-empty="true"
      :layout-config="showMargins ? {} : {last:{ controlSpacing: 'none'}}"
      @change="setValue('letterSpacing', $event, true)"
      @reset="handleReset('letterSpacing')"/>

    <sides-control
      v-if="showMargins"
      :value="getValue('margin')"
      :units="typography.marginUnits"
      :sides="marginSidesConfig"
      :units-options="typography.marginUnitOptions"
      :layout-config="{last:{ controlSpacing: 'none'}}"
      label="Margin"
      @change="setValue('margin', $event)"
      @reset="handleReset('margin')"/>

  </div>
</template>

<script>
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import FontSelect from '../../../../controls/FontSelect';
import SelectControl from '../../../../controls/Select';
import Media from '../../common/Media';
import Slider from '../../../../controls/Slider';
import SliderWithUnit from '../../../../controls/SliderWithUnit';
import Typography from '@/common/node-structure/styles/typography';
import HColorPicker from '@/components/controls/ColorPicker';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import ResetButton from '@/components/controls/ResetButton';
import { getFontWeights } from '@/common/node-structure/styles/typography';
import SidesControl from '@/components/controls/SidesControl';

let marginSidesConfig = [
  {
    label: 'Top',
    name: 'top',
  },
  {
    label: 'Bottom',
    name: 'bottom',
  },
];

export default {
  name: 'FontControl',
  components: {
    ResetButton,
    FontSelect,
    SelectControl,
    Media,
    Slider,
    SliderWithUnit,
    HColorPicker,
    SidebarLayoutControl,
    SelectControlOld,
    SidesControl,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
    },
    popoverOpened: {
      type: Boolean,
      default: true,
    },
    showMargins: {
      type: Boolean,
      default: false,
    },
    showHeaders: {
      type: Boolean,
      default: false,
    },
    showColor: {
      type: Boolean,
      default: true,
    },
    showLineHeight: {
      type: Boolean,
      default: true,
    },
    showTextDecoration: {
      type: Boolean,
      default: true,
    },
    showSize: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      typography: Typography,
      sizeUnits: Typography.sizeUnits,
      transformOptions: Typography.transformOptions,
      styleOptions: Typography.styleOptions,
      decorationOptions: Typography.decorationOptions,
      lineHeightUnits: Typography.lineHeightUnits,
      letterSpacingUnits: Typography.letterSpacingUnits,
      marginUnitOptions: Typography.marginUnitOptions,
      marginSidesConfig,
    };
  },
  computed: {
    fontWeights() {
      return getFontWeights(this.getValue('family'));
    },
    sizeControlUnitsSettings() {
      return _.get(
        Typography.sizeUnitsOptions,
        `[${this.value.size.unit}]`,
        {},
      );
    },
    lineHeightControlUnitsSettings() {
      return _.get(
        Typography.lineHeightUnitsOptions,
        `[${this.value.lineHeight.unit}]`,
        {},
      );
    },
    letterSpacingControlUnitsSettings() {
      return _.get(
        Typography.letterSpacingUnitsOptions,
        `[${this.value.letterSpacing.unit}]`,
        {},
      );
    },
  },
  methods: {
    handleChangeFamily({ family, weights }) {
      if (!weights.includes(this.getValue('weight'))) {
        this.setValue('weight', '400');
      }

      this.setValue('family', family);
    },
  },
};
</script>
<style>
</style>
