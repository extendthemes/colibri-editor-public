<template>
  <div>

    <h-color-picker
      :value="getValue('value')"
      label="Color"
      @change="setValue('value', $event,true)"/>
    <sidebar-layout-control
      :use-separator="true"
      label-separator="none">
      <label slot="label">Opacity</label>
      <slider
        slot="control"
        :min="0"
        :max="1"
        :step="0.01"
        :value="getValue('opacity')"
        show-input
        @change="setValue('opacity', $event)"/>
      <reset-button
        slot="controlRight"
        @click="handleReset('opacity')"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import HColorPicker from '../../../../controls/ColorPicker';
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import Slider from '../../../../controls/Slider';
import ResetButton from '../../../../controls/ResetButton';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'BackgroundOverlayColorControl',
  components: {
    HColorPicker,
    Slider,
    ResetButton,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      type: Object,
      required: true,
    },
  },
};
</script>
<style scoped>
</style>
