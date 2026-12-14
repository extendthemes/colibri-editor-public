<template>
  <sidebar-layout-control
    :control-spacing="getLayoutData('last.controlSpacing')"
    :label-spacing="getLayoutData('last.labelSpacing')"
    :use-separator="getLayoutData('useSeparator')">
    <label slot="label">{{ label }}</label>
    <select-control
      slot="control"
      :value="val"
      :items="items"
      options-type="svg"
      @change="$emit('change', $event)"/>
  </sidebar-layout-control>
</template>

<script>
import SelectControl from '@/components/controls/Select';
import horizontalAlignConfig from '@/common/node-structure/props/horizontal-align';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';
import { HORIZONTAL_ALIGN_OPTIONS as HORIZONTAL_ALIGN_STYLE_OPTIONS } from '@/common/node-structure/props/horizontal-align-style';
import _ from '@/common/utils/lodash';

export default {
  name: 'HorizontalAlign',
  components: {
    SelectControl,
    SidebarLayoutControl,
  },
  mixins: [SidebarLayoutMixin],
  props: {
    value: {
      type: String,
    },
    label: {
      default: 'Horizontal align',
    },
    useStyleItems: {
      type: Boolean,
      default: false,
    },
    layoutConfig: {
      type: Object,
      default() {
        return {
          last: {
            labelSpacing: 'medium',
          },
        };
      },
    },
  },

  data() {
    return {
      horizontalAlignConfig,
    };
  },
  computed: {
    items() {
      if (this.useStyleItems) {
        return HORIZONTAL_ALIGN_STYLE_OPTIONS;
      }

      return horizontalAlignConfig.horizontalAlignOptions;
    },
    val() {
      if (this.value) {
        return this.value;
      }
      return horizontalAlignConfig.defaultValue;
    },
  },
};
</script>
