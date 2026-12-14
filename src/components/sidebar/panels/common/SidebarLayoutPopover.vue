<template>
  <div>
    <el-popover
      ref="popover"
      :width="popoverWidth"
      placement="right-start"
      title=""
      trigger="click"
      popper-class="sidebar-popover-container"
      @show="show=true">
      <slot/>
    </el-popover>

    <sidebar-layout-control
      :label-spacing="labelSpacing"
      :use-separator="useSeparator">
      <label slot="label">{{ label }}</label>

      <template v-if="hasToggle">
        <el-switch
          slot="labelRight1"
          :value="toggleValue"
          class="switch-shadow"
          @change="emitToggleChange"/>
      </template>

      <template
        v-if="showAsButton && hasDefaultSlot"
        slot="labelRight1">
        <settings-button
          v-popover:popover

          :disabled="optionsDisabled"/>
      </template>

      <template
        v-if="!showAsButton && hasDefaultSlot"
        slot="labelRight2">
        <options-button
          v-popover:popover

          :disabled="optionsDisabled"/>
      </template>

    </sidebar-layout-control>
  </div>
</template>

<script>
import BackgroundControl from '@/components/sidebar/panels/style/BackgroundControl';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import OptionsButton from '@/components/controls/OptionsButton';
import SettingsButton from '@/components/controls/SettingsButton';

export default {
  name: 'SidebarLayoutPopover',
  components: {
    SettingsButton,
    OptionsButton,
    SidebarLayoutControl,
    BackgroundControl,
  },
  props: {
    label: {
      type: String,
      default: 'Popover Element',
    },
    labelSpacing: {
      type: String,
      default: 'large',
    },
    popoverWidth: {
      type: String,
      default: '300',
    },
    useSeparator: {
      type: Boolean,
      default: false,
    },

    showAsButton: {
      type: Boolean,
      default: false,
    },
    hasToggle: {
      type: Boolean,
      default: false,
    },

    toggleValue: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      show: false,
    };
  },

  computed: {
    hasDefaultSlot() {
      return !!this.$slots.default;
    },
    optionsDisabled() {
      if (!this.hasToggle) {
        return false;
      } else {
        return !this.toggleValue;
      }
    },
  },

  methods: {
    emitToggleChange(value) {
      this.$emit('toggle', value);
    },
  },
};
</script>

<style scoped>
</style>
