<template>
  <sidebar-layout-control
    :control-spacing="getLayoutData('last.controlSpacing')"
    :label-spacing="getLayoutData('last.labelSpacing')"
    :use-separator="getLayoutData('useSeparator')">
    <label slot="label">{{ label }}</label>
    <select-control
      slot="control"
      :disabled="disabled"
      :value="val"
      :items="verticalAlignConfig.verticalAlignOptions"
      @change="$emit('change', $event)"/>
  </sidebar-layout-control>
</template>

<script>
import SelectControl from '@/components/controls/Select';
import verticalAlignConfig from '@/common/node-structure/props/vertical-align';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import SidebarLayoutMixin from '@/components/sidebar/panels/content/common/mixins/sidebar-layout';

export default {
  name: 'VerticalAlign',
  components: {
    SelectControl,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
  },
  mixins: [SidebarLayoutMixin],
  props: {
    value: {
      type: String,
    },
    label: {
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    labelSpacing: {},
    controlSpacing: {},
    layoutConfig: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  data() {
    return {
      verticalAlignConfig,
    };
  },
  computed: {
    val() {
      if (!_.isUndefined(this.value) || !_.isNull(this.value)) {
        return this.value;
      }
      return verticalAlignConfig.default;
    },
  },
};
</script>
