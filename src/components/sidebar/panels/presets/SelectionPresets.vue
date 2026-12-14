<template>


</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import _ from '@/common/utils/lodash';
import PresetsList from '@/components/sidebar/panels/presets/PresetsList';
import { applyPreset } from '@/common/node-structure/presets';
import SidebarButton from '@/components/controls/SidebarButton';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import { getNodeSetting } from '@/common/node-structure/structure';
import { ELEMENTS } from '@/page-components/components-list';

export default {
  name: 'SelectionPresets',
  components: {
    SidebarLayoutContainer,
    SidebarButton,
    PresetsList,
    SidebarLayoutControl,
  },
  props: {
    selection: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      loadPresetPopover: false,
    };
  },

  computed: {
    type() {
      return _.get(this.selection, 'name', '');
    },

    presetsByType() {
      return this.$store.getters['content/presetsByType'];
    },

    presets() {
      return _.get(this.presetsByType, this.type, []);
    },

    enabledPresets() {
      return [ELEMENTS.BUTTON, ELEMENTS.ICON];
    },

    hasPresets() {
      return this.enabledPresets.indexOf(this.type) != -1;
    },
  },

  methods: {
    showPresets() {
      this.$store.dispatch('ui/showPresetsPanel', {
        selectionId: this.selection ? this.selection.id : -1,
        items: this.presets,
      });
    },
    applyPreset(presetObj) {
      let preset = JSON.parse(presetObj.value);
      applyPreset(this.selection, preset);
    },
  },
};
</script>

<style lang="scss">
.presets-picker-container {
  width: 400px;
}
</style>

<style lang="scss" scoped="scoped">
.choose-preset {
  background: $theme-controls-primary-color !important;
  color: white !important;
  &:hover {
    background: $theme-controls-primary-color-hover !important;
  }
}
.spacing {
  padding: 0 !important;
  .el-collapse-item__content {
    padding: 0 !important;
  }
}
</style>
