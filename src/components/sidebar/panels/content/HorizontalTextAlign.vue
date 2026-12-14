<template>
  <div>
    <sidebar-layout-control label-spacing="none">
      <label slot="label">{{ label }}</label>
      <reset-button
        slot="labelRight"
        @click="handleReset('')"/>
    </sidebar-layout-control>
    <sidebar-layout-control
      :control-spacing="getLayoutData('last.controlSpacing')"
      :label-spacing="getLayoutData('last.labelSpacing')"
      :use-separator="getLayoutData('useSeparator')">
      <label slot="label"/>
      <select-control
        slot="control"
        :value="value"
        :items="horizontalAlignItems"
        options-type="svg"
        @change="setValue('', $event, false)"/>
    </sidebar-layout-control>
  </div>
</template>

<script>
import SelectControl from '@/components/controls/Select';
import horizontalTextAlignConfig from '@/common/node-structure/props/horizontal-text-align';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import ResetButton from '@/components/controls/ResetButton';
import RootCommunicationMixin from '@/common/mixins/communications/root-communication';
export default {
  name: 'HorizontalTextAlign',
  components: {
    ResetButton,
    SelectControl,
    SidebarLayoutControl,
  },
  mixins: [SidebarLayoutMixin, RootCommunicationMixin],
  props: {
    value: {
      type: String,
      default: '',
    },
    justify: {
      type: Boolean,
      default: true,
    },
    label: {
      type: String,
      default: 'Text align',
    },
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      horizontalTextAlignConfig,
    };
  },
  computed: {
    horizontalAlignItems() {
      if (!this.justify) {
        return horizontalTextAlignConfig.horizontalTextAlignOptionsSimple;
      } else {
        return horizontalTextAlignConfig.horizontalTextAlignOptions;
      }
    },
  },
};
</script>
