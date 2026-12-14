<template>
  <div>

    <sidebar-layout-control>
      <label slot="label">Type</label>
      <select-control-old
        slot="labelRight0"
        :value="getPropInMedia('frame.type')"
        :items="imageConfig.frameTypeOptions"
        @change="setPropInMedia('frame.type', $event);changeFrameType($event)"/>
    </sidebar-layout-control>

    <h-color-picker
      :value="getColor()"
      label="Color"
      @change="setColor($event)"/>

    <slider-with-unit
      :value="getStyle('width', {}, {
        styledComponent: 'frameImage',
      })"
      :min="imageConfig.procentUnitsOptions.min"
      :max="imageConfig.procentUnitsOptions.max"
      :step="imageConfig.procentUnitsOptions.step"
      :unit-options="imageConfig.procentUnits"
      :label="'Width'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setStyle('width', $event, {
      styledComponent: 'frameImage' })"/>

    <slider-with-unit
      :value="getStyle('height', {}, {
        styledComponent: 'frameImage',
      })"
      :min="imageConfig.procentUnitsOptions.min"
      :max="imageConfig.procentUnitsOptions.max"
      :step="imageConfig.procentUnitsOptions.step"
      :unit-options="imageConfig.procentUnits"
      :label="'Height'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setStyle('height', $event, {
      styledComponent: 'frameImage' })"/>

    <slider-with-unit
      :value="getStyle('transform.translate.x',{}, {
      styledComponent: 'frameImage' })"
      :min="imageConfig.frameOffsetTransformOptions.min"
      :max="imageConfig.frameOffsetTransformOptions.max"
      :step="imageConfig.frameOffsetTransformOptions.step"
      :unit-options="imageConfig.procentUnits"
      :label="'Offset left'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setStyle('transform.translate.x',$event, {
      styledComponent: 'frameImage' })"/>

    <slider-with-unit
      :value="getStyle('transform.translate.y',{}, {
      styledComponent: 'frameImage' })"
      :min="imageConfig.frameOffsetTransformOptions.min"
      :max="imageConfig.frameOffsetTransformOptions.max"
      :step="imageConfig.frameOffsetTransformOptions.step"
      :unit-options="imageConfig.procentUnits"
      :label="'Offset top'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setStyle('transform.translate.y',$event, {
      styledComponent: 'frameImage' })"/>

    <slider-with-unit
      v-if="getPropInMedia('frame.type')==='border'"
      :value="getThickness()"
      :min="imageConfig.frameThicknessOptions.min"
      :max="imageConfig.frameThicknessOptions.max"
      :step="imageConfig.frameThicknessOptions.step"
      :unit-options="imageConfig.dimensionsUnits"
      :label="'Frame thickness'"
      :show-slider="showSlider"
      value-can-be-empty
      @change="setThickness($event)"/>

    <sidebar-layout-control
      label-spacing="large">
      <label slot="label">Show frame over image</label>
      <el-switch
        slot="labelRight"
        :value="getPropInMedia('showFrameOverImage')"
        @change="setPropInMedia('showFrameOverImage', $event),setFrameOverImage($event)"/>
    </sidebar-layout-control>

    <sidebar-layout-control label-spacing="none">
      <label slot="label">Show frame shadow</label>
      <el-switch
        slot="labelRight"
        :value="getPropInMedia('showFrameShadow')"
        @change="setPropInMedia('showFrameShadow', $event)"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import HColorPicker from '@/components/controls/ColorPicker';
import Slider from '@/components/controls/Slider';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ResetButton from '@/components/controls/ResetButton';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import imageConfig from '../index';
import BasePanel from '@/components/sidebar/panels/BasePanel';

export default {
  name: 'FrameOptionsControl',
  components: {
    ResetButton,
    HColorPicker,
    Slider,
    SelectControlOld,
    SidebarLayoutControl,
    SliderWithUnit,
  },
  extends: BasePanel,
  props: {
    showSlider: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return { imageConfig };
  },
  methods: {
    changeFrameType($event) {
      if ($event === 'border') {
        this.setStyle('backgroundColor', 'transparent', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.top.style', 'solid', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.bottom.style', 'solid', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.left.style', 'solid', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.right.style', 'solid', {
          styledComponent: 'frameImage',
        });
      } else {
        this.setStyle('backgroundColor', this.getColor(), {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.top.style', 'none', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.bottom.style', 'none', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.left.style', 'none', {
          styledComponent: 'frameImage',
        });
        this.setStyle('border.right.style', 'none', {
          styledComponent: 'frameImage',
        });
      }
    },
    setFrameOverImage($event) {
      if ($event) {
        this.setStyle('zIndex', 1, {
          styledComponent: 'frameImage',
        });
      } else {
        this.setStyle('zIndex', -1, {
          styledComponent: 'frameImage',
        });
      }
    },
    getThickness() {
      return this.getStyle(
        'border.top.width',
        {},
        {
          styledComponent: 'frameImage',
        },
      );
    },
    setThickness($event) {
      this.setStyle('border.top.width', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyle('border.bottom.width', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyle('border.left.width', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyle('border.right.width', $event, {
        styledComponent: 'frameImage',
      });
    },
    getColor() {
      return this.getStyle('border.top.color', '', {
        styledComponent: 'frameImage',
      });
    },
    setColor($event) {
      this.setStyleFromChild('border.top.color', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyleFromChild('border.left.color', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyleFromChild('border.right.color', $event, {
        styledComponent: 'frameImage',
      });
      this.setStyleFromChild('border.bottom.color', $event, {
        styledComponent: 'frameImage',
      });
      if (this.getPropInMedia('frame.type') !== 'border') {
        this.setStyleFromChild('backgroundColor', $event, {
          styledComponent: 'frameImage',
        });
      }
    },
  },
};
</script>
