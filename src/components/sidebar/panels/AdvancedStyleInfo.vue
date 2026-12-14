<template>
  <div>
    <sidebar-layout-container
      v-if="showInfo"
      top-spacing="extraLarge"
      class="advance-sidebar-panel">
      <ancestor-info :ancestor="ancestor"/>
      <link-style
        :component-style-refs="componentStyleRefs"
        :ref-count="refCount"
        :node="selection"/>

      <sidebar-layout-control
        v-if="editingOptions.length > 1"
        class="advanced-styled-component-selector advanced-pro-editing"
        label-spacing="extraLarge">
        <label slot="label">Editing<advanced-pro-badge :content="editingTooltip"/></label>
        <advanced-pro-field
          slot="labelRight"
          :value="editingLabel"
          :select="true"/>
      </sidebar-layout-control>

      <advanced-pro-states
        v-if="stateLabels.length"
        :labels="stateLabels"
        :selected="selectedState"/>
    </sidebar-layout-container>

    <advanced-pro-info
      :titles="groupTitles"
      :usource="usource"/>
  </div>
</template>

<script>
import _ from '@/common/utils/lodash';
import BasePanel from './BasePanel';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import LinkStyle from '@/components/sidebar/panels/common/LinkStyle';
import AncestorInfo from '@/components/sidebar/panels/common/AncestorInfo';
import AdvancedProBadge from '@/components/sidebar/panels/AdvancedProBadge';
import AdvancedProField from '@/components/sidebar/panels/AdvancedProField';
import AdvancedProStates from '@/components/sidebar/panels/AdvancedProStates';
import AdvancedProInfo from '@/components/sidebar/panels/AdvancedProInfo';
import advancedFreeMap from '@/components/sidebar/panels/advanced-free-map.json';
import { statesById } from '@/common/node-structure/states';

export default {
  name: 'AdvancedStyleInfo',
  components: {
    SidebarLayoutContainer,
    SidebarLayoutControl,
    LinkStyle,
    AncestorInfo,
    AdvancedProBadge,
    AdvancedProField,
    AdvancedProStates,
    AdvancedProInfo,
  },
  extends: BasePanel,
  props: {
    selectionModel: {
      type: Object,
      default() {
        return {};
      },
    },
    usource: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      editingTooltip: 'Styling the parts of the element separately is available in Colibri PRO.',
    };
  },
  computed: {
    model() {
      return this.selectionModel;
    },
    componentStyleRefs() {
      let getComponentStyleRefs = this.getSetting('getComponentStyleRefs');
      if (!getComponentStyleRefs) {
        return [];
      }
      return getComponentStyleRefs(this.model);
    },
    refCount() {
      let byId = this.$store.getters['sheet/byId'];
      let ref = _.get(this.selectionModel, 'styleRef', false);
      if (!ref) {
        return 0;
      }
      let style = _.get(byId, ref);
      return _.get(style, 'nodes', []).length;
    },
    mapEntry() {
      return _.get(advancedFreeMap, _.get(this.model, 'name', ''), null);
    },
    editingOptions() {
      return _.get(this.mapEntry, 'editing', []);
    },
    mapStyle() {
      let styles = _.get(this.mapEntry, 'styles', {});
      if (_.has(styles, [this.styledComponent])) {
        return styles[this.styledComponent];
      }
      return _.get(styles, [_.get(this.mapEntry, 'defaultStyle', '')], null);
    },
    editingLabel() {
      let option = _.find(this.editingOptions, pair => pair[0] === this.styledComponent);
      if (!option) {
        option = _.find(this.editingOptions, pair => pair[0] === _.get(this.mapEntry, 'defaultStyle'));
      }
      return option ? option[1] : '';
    },
    stateIds() {
      return _.get(this.mapStyle, 'states', []);
    },
    stateLabels() {
      if (!this.stateIds.length) {
        return [];
      }
      return ['normal']
        .concat(this.stateIds)
        .map(id => _.get(statesById, [id, 'label'], ''));
    },
    selectedState() {
      return this.stateIds.indexOf(this.state) + 1;
    },
    groupTitles() {
      let groups = _.get(this.mapStyle, 'groups', {});
      return _.get(groups, [this.state], _.get(groups, [''], []));
    },
    showInfo() {
      return (
        !!this.ancestor ||
        this.refCount > 1 ||
        this.editingOptions.length > 1 ||
        this.stateLabels.length > 0
      );
    },
  },
};
</script>

<style>
.advanced-styled-component-selector.advanced-pro-editing .h-label-right {
  flex: 1 1 0%;
  min-width: 0;
}
</style>
