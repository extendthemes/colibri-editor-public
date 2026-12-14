<template>
  <div>
    <sidebar-layout-control>
      <select-control
        slot="control"
        :value="boxShadowTypeSelected"
        :items="BOX_SHADOW_TYPES.OPTIONS"
        @change="handleChangeBoxShadowType"/>
    </sidebar-layout-control>
    <box-shadow-preset-control
      v-if="boxShadowType.preset"
      :value="value"
      @change="setValue('', $event)"/>
    <box-shadow-custom-control
      v-if="boxShadowType.custom"
      :show-position="showPosition"
      :value="value"
      @change="setValue('', $event, true)"/>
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
import BoxShadowCustomControl from '@/components/sidebar/panels/style/box-shadow/BoxShadowCustomControl';
import { LAYERS_PRESETS } from '@/components/sidebar/panels/style/box-shadow/index';
import BoxShadowPresetControl from '@/components/sidebar/panels/style/box-shadow/BoxShadowPresetControl';
import _ from '@/common/utils/lodash';

const BOX_SHADOW_TYPES_VALUES = {
  PRESET: 'preset',
  CUSTOM: 'custom',
};

const BOX_SHADOW_TYPES_OPTIONS = [
  { value: BOX_SHADOW_TYPES_VALUES.PRESET, label: 'Preset' },
  { value: BOX_SHADOW_TYPES_VALUES.CUSTOM, label: 'Custom' },
];

const BOX_SHADOW_TYPES = {
  VALUES: BOX_SHADOW_TYPES_VALUES,
  OPTIONS: BOX_SHADOW_TYPES_OPTIONS,
};
export default {
  name: 'BoxShadowControl',
  components: {
    BoxShadowPresetControl,
    BoxShadowCustomControl,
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
      BOX_SHADOW_TYPES,
      positionOptions,
      boxShadowTypeSelected: null,
    };
  },
  computed: {
    boxShadowType() {
      return {
        preset: this.boxShadowTypeSelected === BOX_SHADOW_TYPES_VALUES.PRESET,
        custom: this.boxShadowTypeSelected === BOX_SHADOW_TYPES_VALUES.CUSTOM,
      };
    },
  },
  methods: {
    initState() {
      this.$nextTick(() => {
        let layer = this.value;
        let isPreset = LAYERS_PRESETS.some(layers_preset =>
          _.isEqual(layer, layers_preset[0]),
        );
        if (isPreset) {
          this.boxShadowTypeSelected = BOX_SHADOW_TYPES_VALUES.PRESET;
        } else {
          this.boxShadowTypeSelected = BOX_SHADOW_TYPES_VALUES.CUSTOM;
        }
      });
    },
    handleChangeBoxShadowType($event) {
      this.boxShadowTypeSelected = $event;
    },
  },
};
</script>
