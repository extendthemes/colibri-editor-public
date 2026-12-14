<template>
  <div>
    <sidebar-layout-container
      v-if="showBasicStyleSidebarPanel"
      top-spacing="extraLarge"
      class="advance-sidebar-panel">
      <ancestor-info
        :ancestor="ancestor"/>
      <link-style
        :component-style-refs="componentStyleRefs"
        :ref-count="refCount"
        :node="selection"/>
      <div v-if="!selectionUi">Go to advanced</div>
    </sidebar-layout-container>
    <sidebar-layout-container>

      <sidebar-layout-control control-spacing="none">
        <panel-cache
          slot="control"
          :selection="selection"
          class="panel-cache"
          type="basicStyle"/>
      </sidebar-layout-control>
    </sidebar-layout-container>
  </div>
</template>
<script>
import BasePanel from './BasePanel';
import StateSelector from '@/components/sidebar/panels/common/StateSelector';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import Media from '@/components/sidebar/panels/common/Media';
import HButton from '@/components/controls/Button';
import LinkStyle from '@/components/sidebar/panels/common/LinkStyle';
import { getComponentPanel } from '@/components/sidebar/panels/config';
import InfoBox from '@/components/ui/InfoBox';
import AncestorInfo from '@/components/sidebar/panels/common/AncestorInfo';
import _ from '@/common/utils/lodash';
import PresetsList from '@/components/sidebar/panels/presets/PresetsList';
import PanelCache from '@/components/sidebar/panels/PanelCache';
export default {
  name: 'BasicStylePanel',
  components: {
    PanelCache,
    PresetsList,
    AncestorInfo,
    InfoBox,
    LinkStyle,
    HButton,
    SelectControlOld,
    StateSelector,
    SidebarLayoutContainer,
    SidebarLayoutControl,
    Media,
  },
  extends: BasePanel,
  props: {
    selectionModel: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  computed: {
    componentStyleRefs() {
      let getComponentStyleRefs = this.getSetting('getComponentStyleRefs');
      if (!getComponentStyleRefs) {
        console.error('getComponentStyleRefs function not found');
        return [];
      }
      return getComponentStyleRefs(this.model);
    },

    showBasicStyleSidebarPanel() {
      let bool = false;
      if (this.ancestor) {
        bool = true;
      }
      if (this.refCount > 1) {
        bool = true;
      }
      if (!this.selectionUi) {
        bool = true;
      }
      return bool;
    },
    refCount() {
      let byId = this.$store.getters['sheet/byId'];
      let ref = _.get(this.selection, 'styleRef', false);
      if (!ref) {
        return 0;
      }
      let style = _.get(byId, ref);
      let count = _.get(style, 'nodes', []).length;
      return count;
    },
    model() {
      return this.selectionModel;
    },
    selectionUi() {
      let name = _.get(this.selection, 'name');
      let panel = getComponentPanel(name, 'basicStyle');
      if (panel) {
        return panel;
      }
    },
  },
};
</script>
