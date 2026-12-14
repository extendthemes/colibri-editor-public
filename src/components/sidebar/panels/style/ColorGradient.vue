<template>
  <div class="container-color-gradient">
    <el-popover
      ref="gradientOptions"
      placement="right-start"
      title=""
      width="300"
      trigger="click"
      popper-class="sidebar-popover-container">
      <sidebar-layout-control
        :use-separator="true"
        label-spacing="none">
        <label slot="label">Angle</label>
        <slider
          slot="control"
          :min="0"
          :max="360"
          :value="getValue('image[0].source.gradient.angle')"
          show-input
          @change="setValue('image[0].source.gradient.angle', $event)"/>
      </sidebar-layout-control>
      <gradient-points-control
        v-for="(step, index) in getValue('image[0].source.gradient.steps')"
        :key="index"
        :index="index"
        :value="step"
        @change="setValue('image[0].source.gradient.steps', $event, true)"/>
    </el-popover>

    <el-popover
      ref="gradientPicker"
      placement="right"
      popper-class="sidebar-popover-container web-gradient-picker-container"
      trigger="click"
      @hide="onClosePopover"
      @show="onShowPopover">
      <web-gradient-picker
        v-if="showGradientPicker"
        @change="handleWebGradientPicked"/>
    </el-popover>


    <sidebar-layout-control
      :use-separator="getLayoutData('useSeparator')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :control-spacing="getLayoutData('last.controlSpacing')"
      class="sidebar-color-gradient">
      <label slot="label">{{ label }}</label>
      <reset-button
        slot="labelRight0"
        @click="handleReset('')"/>
      <select-control
        slot="labelRight1"
        :value="stateType"
        :items="stateTypeOptions"
        class="container-selector"
        options-type="svg"
        @change="changeState($event)"/>
      <div
        v-show="stateType==='gradient'"
        slot="labelRight2"
        style="position: relative;"
        class="">
        <options-button
          v-popover:gradientOptions
          class="container-settings-gradient"/>
        <div
          v-popover:gradientPicker
          ref="gradientPickerButton"
          :style="computedGradientCss"
          class="container-gradient"/>
      </div>
      <h-color-picker
        v-show="stateType!=='gradient'"
        slot="labelRight2"
        :value="getValue('color')"
        :show-reset="false"
        :only-color-picker="true"
        :layout-config="{last: {labelSpacing: 'none'}}"
        @change="setValue('color', $event,true)"/>
    </sidebar-layout-control>

  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import RootCommunication from '@/common/mixins/communications/root-communication';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import GradientPointsControl from '@/components/sidebar/panels/style/background-control/GradientPointsControl';
import Slider from '@/components/controls/Slider';
import WebGradientPicker from '@/components/controls/WebGradientPicker';
import OptionsButton from '@/components/controls/OptionsButton';
import ResetButton from '@/components/controls/ResetButton';
import HColorPicker from '@/components/controls/ColorPicker';
import {
  getBackgroundGradientCss,
  applyGradientAlpha,
} from '@/common/node-structure/styles/background/image';
import Background, {
  BackgroundTypes,
} from '@/common/node-structure/styles/background/background';

let background = Background.default;

export default {
  name: 'ColorGradient',
  components: {
    SidebarLayoutControl,
    GradientPointsControl,
    Slider,
    WebGradientPicker,
    OptionsButton,
    ResetButton,
    HColorPicker,
  },
  mixins: [RootCommunication, SidebarLayoutMixin],
  props: {
    value: {
      type: Object,
      default() {
        return {};
      },
    },
    label: {
      type: String,
      default: 'Background',
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: { labelSpacing: 'large' },
        };
      },
    },
  },
  data() {
    return {
      showGradientPicker: false,
      stateType: '',
      stateTypeOptions: [
        {
          label: 'Color',
          value: 'none',
          iconPath: 'font-awesome/paint-brush',
        },
        {
          label: 'Gradient',
          value: 'gradient',
          iconPath: 'internal/gradient',
        },
      ],
    };
  },
  computed: {
    computedGradientCss() {
      return {
        backgroundImage: getBackgroundGradientCss(
          this.val.image[0].source.gradient,
        ),
      };
    },
    val() {
      let val = _.merge({}, background, this.value);
      this.stateType = val.type;
      return val;
    },
    type() {
      return this.val.type;
    },
  },
  methods: {
    onShowPopover() {
      this.showGradientPicker = true;
    },
    onClosePopover() {
      this.showGradientPicker = false;
    },
    reset() {
      this.setValue('type', 'none');
      this.handleReset('');
    },
    changeState($event) {
      this.stateType = $event;
      if ($event === 'none') {
        this.setValue('type', 'none');
      } else {
        this.setValue('type', 'gradient');
        this.setValue('image[0].source.type', 'gradient');
        this.$refs['gradientPickerButton'].click();
      }
    },
    handleWebGradientPicked(gradient) {
      this.setValue('image[0].source.gradient', gradient);
      this.setValue('type', 'gradient');
      this.setValue('image[0].source.type', 'gradient');
      gradient = applyGradientAlpha(gradient, 0.8);
      this.$refs['gradientPickerButton'].click();
    },
  },
};
</script>
<style lang="scss">
.container-color-gradient {
  .sidebar-color-gradient {
    .h-row > div:last-child {
      margin-left: 0 !important;
    }

    .container-selector {
      width: 64px;
      height: 32px;
    }
    .container-gradient {
      width: 64px;
      overflow: hidden;
      height: 32px;
      border: solid 1px rgb(186, 198, 220);
      border-top-right-radius: 3px;
      border-bottom-right-radius: 3px;
      float: right;
      cursor: pointer;
      &:hover {
        border-color: #1989fa;
      }
    }
    .container-settings-gradient {
      width: 32px;
      height: 32px;
      position: absolute;
      top: 8px;
      left: 40px;
    }
    .preview-color-box {
      height: 32px;
      width: 64px !important;
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
      padding: 0;
      border-color: rgb(186, 198, 220);
    }
    .preview-color-box-layer {
      border-radius: 0;
    }
    .color-picker-container {
      float: right;
    }

    .container-selector {
      .el-button:last-child {
        border-radius: 0;
        margin-right: -1px;
      }
      .el-button {
        padding-top: 0;
        padding-bottom: 0;
        height: 32px;
        width: 32px;
        &:last-child {
          border-radius: 0;
          svg {
            width: 20px !important;
            height: 20px !important;
          }
        }
      }
    }
  }
}
</style>
