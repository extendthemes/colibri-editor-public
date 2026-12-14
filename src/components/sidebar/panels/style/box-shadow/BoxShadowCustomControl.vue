<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Horizontal</label>
      <slider
        slot="control"
        :value="getValue('x')"
        :min="-100"
        :max="100"
        show-input
        value-can-be-empty
        @change="setValue('x', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('x')"/>
    </sidebar-layout-control>
    <sidebar-layout-control>
      <label slot="label">Vertical</label>
      <slider
        slot="control"
        :value="getValue('y')"
        :min="-100"
        :max="100"
        show-input
        value-can-be-empty
        @change="setValue('y', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('y')"/>
    </sidebar-layout-control>


    <sidebar-layout-control>
      <label slot="label">Spread</label>
      <slider
        slot="control"
        :value="getValue('spread')"
        :min="-100"
        :max="100"
        show-input
        value-can-be-empty
        @change="setValue('spread', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('spread')"/>
    </sidebar-layout-control>
    <sidebar-layout-control>
      <label slot="label">Blur</label>
      <slider
        slot="control"
        :value="getValue('blur')"
        show-input
        value-can-be-empty
        @change="setValue('blur', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('blur')"/>
    </sidebar-layout-control>

    <h-color-picker
      :value="getValue('color')"
      label="Color"
      @change="setValue('color', $event,true)"/>

    <sidebar-layout-control
      v-show="showPosition"
      control-spacing="none">
      <label slot="label">Position</label>
      <select-control
        slot="control"
        :value="getValue('inset')"
        :items="positionOptions"
        @change="setValue('inset', $event)"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import HColorPicker from '../../../../controls/ColorPicker';
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import Slider from '../../../../controls/Slider';
import SelectControl from '../../../../controls/Select';
import { positionOptions } from '@/common/node-structure/styles/box-shadow';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ResetButton from '@/components/controls/ResetButton';



export default {
  name: 'BoxShadowCustomControl',
  components: {
    ResetButton,
    HColorPicker,
    Slider,
    SelectControl,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
    },
    showPosition: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      positionOptions,
    };
  },

};
</script>
