<template>
  <div>
    <el-popover
      ref="gradientPicker"
      placement="right"
      popper-class="sidebar-popover-container web-gradient-picker-container"
      trigger="click">
      <web-gradient-picker @change="handleWebGradientPicked"/>
    </el-popover>
    <sidebar-layout-control control-spacing="none">
      <div
        v-popover:gradientPicker
        slot="control"
        ref="gradientPickerButton"
        :style="computedGradientCss"
        class="gradient-container"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import HButton from './Button';
import {
  getBackgroundGradientCss,
  applyGradientAlpha,
} from '@/common/node-structure/styles/background/image';
import WebGradientPicker from './WebGradientPicker';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import OptionsButton from '@/components/controls/OptionsButton';

export default {
  name: 'GradientPicker',
  components: {
    HButton,
    WebGradientPicker,
    SidebarLayoutControl,
    OptionsButton,
  },
  props: {
    label: {
      type: String,
      default: 'Gradient',
    },
    gradient: {
      type: Object,
      required: true,
    },
  },
  computed: {
    computedGradientCss() {
      return {
        backgroundImage: getBackgroundGradientCss(this.gradient),
      };
    },
  },
  methods: {
    handleWebGradientPicked(gradient) {
      gradient = applyGradientAlpha(gradient, 0.8);
      this.$refs['gradientPickerButton'].click();
      this.$emit('change', gradient);
    },
  },
};
</script>

<style scoped>
</style>
