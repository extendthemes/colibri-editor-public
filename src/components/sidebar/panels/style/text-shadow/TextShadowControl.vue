<template>
  <div>
    <h-color-picker
      :value="getValue('color')"
      label="Color"
      @change="setValue('color', $event,true)"/>
    <sidebar-layout-control
      label-spacing="none"
      control-spacing="medium">
      <label slot="label">Blur</label>
      <slider
        slot="control"
        :value="getValue('blur')"
        :show="showSlider"
        show-input
        @change="setValue('blur', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      label-spacing="none"
      control-spacing="medium">
      <label slot="label">Horizontal</label>
      <slider
        slot="control"
        :value="getValue('x')"
        :min="-100"
        :max="100"
        :show="showSlider"
        show-input
        @change="setValue('x', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      label-spacing="none"
      control-spacing="none">
      <label slot="label">Vertical</label>
      <slider
        slot="control"
        :value="getValue('y')"
        :min="-100"
        :max="100"
        :show="showSlider"
        show-input
        @change="setValue('y', $event)"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import HColorPicker from '../../../../controls/ColorPicker';
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import Slider from '../../../../controls/Slider';
import { positionOptions } from '@/common/node-structure/styles/box-shadow';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ResetButton from '@/components/controls/ResetButton';

export default {
  name: 'TextShadowControl',
  components: {
    ResetButton,
    HColorPicker,
    Slider,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
    },
    showSlider: {
      type: Boolean,
    },
  },
  data() {
    return {
      positionOptions,
    };
  },
};
</script>
