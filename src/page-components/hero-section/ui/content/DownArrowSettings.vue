<template>
  <sidebar-layout-control label-spacing="none">
    <label slot="label">Down arrow</label>
    <el-switch
      slot="labelRight"
      :value="enabled"
      @change="handleChangeDownArrow"/>
  </sidebar-layout-control>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SettingsButton from '@/components/controls/SettingsButton';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import { properties } from '@/page-components/hero-section';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarButton from '@/components/controls/SidebarButton';
import { DEFAULT_ELEMENT as downArrowDefaultElement } from '@/page-components/scroll-to/sub-components/down-arrow/defaults';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';
import { insertElement } from '@/store/utils';

export default {
  name: 'DownArrowSettings',
  components: {
    SidebarButton,
    SidebarLayoutContainer,
    SliderWithUnit,
    SettingsButton,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [CustomModelPanelsData],
  data() {
    return {
      showPopover: false,
    };
  },
  computed: {
    enabled() {
      return this.getProp('downArrow.enabled');
    },
    downArrowModel() {
      return _.get(this.selection, 'slots.downArrow[0]');
    },
  },
  methods: {
    handleChangeDownArrow($event) {
      if ($event) {
        let downArrowModel = this.downArrowModel;
        if (!downArrowModel) {
          insertElement(downArrowDefaultElement, {
            parentId: this.selection.id,
            slot: 'downArrow',
          });
        }
      }

      this.setProp('downArrow.enabled', $event);
    },
  },
};
</script>
