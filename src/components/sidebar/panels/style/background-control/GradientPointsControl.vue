<template>
  <div>


    <h-color-picker
      :value="getValue('color')"
      label="Color"
      @change="setValue(`[${index}].color`, $event,true)"/>


    <sidebar-layout-control
      :control-spacing="controlSpacingLocation(index)">
      <label slot="label">Location</label>

      <slider
        slot="control"
        :min="0"
        :max="100"
        :value="getValue('position')"
        show-input
        @change="setValue(`[${index}].position`, $event)"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import HColorPicker from '../../../../controls/ColorPicker';
import Slider from '../../../../controls/Slider';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import ResetButton from '@/components/controls/ResetButton';

export default {
  name: 'GradientPointsControl',
  components: {
    ResetButton,
    HColorPicker,
    Slider,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunication],
  props: {
    value: {
      value: Object,
      required: true,
    },
    index: {
      required: true,
    },
  },
  methods: {
    controlSpacingLocation(index) {
      if (index === 1) {
        return 'none';
      }
      return 'large';
    },
  },
};
</script>

<style scoped>
</style>
