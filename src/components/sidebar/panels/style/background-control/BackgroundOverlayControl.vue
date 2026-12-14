<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Overlay Type</label>
      <select-control
        slot="control"
        :items="overlayTypes"
        :value="getValue('type')"
        @change="setValue('type',$event)"/>
    </sidebar-layout-control>

    <component
      :is="overlayTypeControlsArguments.component"
      :value="overlayTypeControlsArguments.value"
      @change="overlayTypeControlsArguments.onChangeCallback"/>

    <sidebar-layout-control>
      <label slot="label">Overlay Shape</label>
      <select-control-old
        slot="control"
        :items="overlayShapes"
        :value="getValue('shape.value')"
        @change="handleShapeChange"/>
    </sidebar-layout-control>


    <sidebar-layout-control
      v-show="showShapeLight"
      label-spacing="none"
      control-spacing="none">
      <label slot="label">Shape light</label>
      <slider
        slot="control"
        :min="0"
        :max="100"
        :value="getValue('light')"
        show-input
        @change="setValue('light', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('light')"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import BackgroundGradientControl from './BackgroundGradientControl';
import BackgroundOverlayColorControl from './BackgroundOverlayColorControl';
import Slider from '../../../../controls/Slider';
import ResetButton from '../../../../controls/ResetButton';
import { properties } from '@/common/node-structure/styles/background/overlay';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';

export default {
  name: 'BackgroundOverlayControl',
  components: {
    BackgroundGradientControl,
    BackgroundOverlayColorControl,
    Slider,
    ResetButton,
    SidebarLayoutControl,
    SelectControlOld,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
    },
  },
  data() {
    return {
      overlayTypes: properties.overlayTypes,
      overlayShapes: properties.shapes.items,
    };
  },
  computed: {
    overlayTypeControlsArguments() {
      let component = null;
      let value = null;
      let onChangeCallback = null;

      switch (this.getValue('type')) {
        case 'shapeOnly':
          component = null;
          value = null;
          onChangeCallback = null;
          break;
        case 'gradient':
          component = 'background-gradient-control';
          value = this.getValue('gradient');
          onChangeCallback = this.handleGradientControlChange;
          break;
        case 'color':
          component = 'background-overlay-color-control';
          value = this.getValue('color');
          onChangeCallback = this.handleColorControlChange;
      }

      return {
        component,
        value,
        onChangeCallback,
      };
    },
    showShapeLight() {
      return this.getValue('shape.value') !== 'none';
    },
    shapeByValue() {
      let shapes = [];
      this.overlayShapes.forEach(shape => {
        shapes[shape.value] = shape;
      });

      return shapes;
    },
  },
  methods: {
    handleGradientControlChange(changes) {
      this.setValue('gradient', changes, true);
    },

    handleColorControlChange(changes) {
      this.setValue('color', changes, true);
    },

    handleShapeChange(newValue) {
      let shape = {
        value: newValue,
        img: this.shapeByValue[newValue].img,
        isTile: this.shapeByValue[newValue].isTile,
      };
      this.setValue('shape', shape);
    },
  },
};
</script>
