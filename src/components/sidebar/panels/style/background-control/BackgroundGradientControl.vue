<template>
  <div>

    <sidebar-layout-control>
      <label slot="label">Gradient</label>
      <gradient-picker
        slot="control"
        :gradient="currentValue"
        @change="handleGradientPicked($event)"/>
    </sidebar-layout-control>
    <pro-more-options
      v-if="!isBackground"
      :block="true"
      usource="background/gradient"/>


    <sidebar-layout-control
      v-if="isBackground"
      label-spacing="none">
      <label slot="label">Attachment</label>
      <select-control-old
        slot="labelRight"
        :items="attachmentItems"
        :value="getValue('attachment')"
        @change="setValue('attachment', $event)"/>
    </sidebar-layout-control>
  </div>
</template>


<script>
import HColorPicker from '../../../../controls/ColorPicker';
import ChildCommunication from '../../../../../common/mixins/communications/child-communication';
import GradientPointsControl from './GradientPointsControl';
import Slider from '../../../../controls/Slider';
import GradientPicker from '../../../../controls/GradientPicker';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import { properties } from '@/common/node-structure/styles/background/image';
import SelectControlOld from '@/components/controls/SelectOld';
import OptionsButton from '@/components/controls/OptionsButton';
import ProMoreOptions from '@/components/controls/free/ProMoreOptions';
import ProMixin from '@/common/mixins/pro-mixin';


let attachmentItems = properties.attachment;

export default {
  name: 'BackgroundGradientControl',
  components: {
    ProMoreOptions,
    OptionsButton,
    SelectControlOld,
    HColorPicker,
    GradientPointsControl,
    Slider,
    GradientPicker,
    SidebarLayoutControl,
  },
  mixins: [ChildCommunication, ProMixin],

  props: {
    value: {
      type: Object,
      default: () => {},
    },
    isBackground: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      attachmentItems,
    };
  },
  computed: {
    disabled() {
      let value = false;
      value = true;
      return value;
    },
    currentValue() {
      if (this.isBackground) {
        return this.value.source.gradient;
      } else {
        return this.value;
      }
    },
  },
  methods: {
    onSettingsClick($event) {
    },
    path(rel) {
      if (this.isBackground) {
        if (rel) {
          rel = `.${rel}`;
        }

        return `source.gradient${rel}`;
      } else {
        return rel;
      }
    },

    handleGradientPicked(gradient) {
      this.$emit('change', {
        path: this.path(''),
        value: gradient,
      });
    },
  },
};
</script>

<style scoped>
</style>
