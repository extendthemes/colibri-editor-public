<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Layout structure"
        name="layoutStructure">

        <sidebar-layout-control
          v-if="isInnerPage">
          <el-button
            slot="label"
            class="full-width"
            @click="loadFrontPageNavigation">
            Use front page navigation
          </el-button>
        </sidebar-layout-control>
        <navigation-layouts
          :panels-data="panelsData"/>

        <sidebar-layout-control>
          <label slot="label">Show top bar</label>
          <el-switch
            slot="labelRight"
            :value="getProp('showTopBar')"
            @change="changeShowTopBar"/>
        </sidebar-layout-control>
        <sidebar-layout-control v-if="false">
          <div slot="control"/>
          <sidebar-button
            slot="controlRight"
            @click="selectTopBar">Select top bar</sidebar-button>
        </sidebar-layout-control>
        <sidebar-layout-control
          :use-separator="true"
          label-spacing="large">
          <label slot="label">Transparent nav</label>
          <el-switch
            slot="labelRight"
            :value="getProp(`overlap`)"
            @change="handleOverlapChange"/>
        </sidebar-layout-control>

        <sidebar-layout-control
          control-spacing="extraLarge">
          <label slot="label">Container width</label>
          <select-control
            slot="control"
            :value="getProp('width')"
            :items="sectionConfig.widthItems"
            @change="setProp('width', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getValue('showTopBar')"
          control-spacing="extraLarge">
          <label slot="label">Top bar width</label>
          <select-control
            slot="control"
            :value="topBarWidth"
            :items="sectionConfig.widthItems"
            @change="setTopBarWidth"/>
        </sidebar-layout-control>

        <slider-with-unit
          :value="getStyle('padding.top')"
          :layout-config="{last: {controlSpacing: 'none'}}"
          label="Navigation padding"
          @change="setStyle('padding.top', $event);
                   setStyle('padding.bottom', $event)"/>

      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SelectControl from '@/components/controls/Select';
import HButton from '@/components/controls/Button';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import Height from '@/components/sidebar/panels/content/Height';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import PropertyList from '@/page-components/common/mixins/property-list';
import _ from '@/common/utils/lodash';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutSeparator from '@/components/layout/SidebarLayoutSeparator';
import ResetButton from '@/components/controls/ResetButton';
import ElementListPreview from '@/components/controls/ElementListPreview';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import { defaultElement as topBarDefaultElement } from '@/page-components/navigation/slots/top-bar/index';
import { sectionConfig } from '@/page-components/section/data/config';
import NavigationLayouts from '@/page-components/navigation/controls/NavigationLayouts';
import { LayoutPreviewUtilsMixin } from '@/page-components/row/mixins/preview-utils';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import OverlapHelper from './helpers/overlap-helper';
import SidebarButton from '@/components/controls/SidebarButton';
import { insertElement } from '@/store/utils';

export default {
  name: 'SectionContent',
  components: {
    SidebarButton,
    SliderWithUnit,
    NavigationLayouts,
    SidebarAddButton,
    ElementListPreview,
    ResetButton,
    MediaSelector,
    VerticalAlign,
    Height,
    SelectControl,
    HButton,
    SidebarLayoutControl,
    SidebarLayoutSeparator,
  },
  extends: ContentBasePanel,
  mixins: [PropertyList, LayoutPreviewUtilsMixin],
  props: {
    showContainerHeight: {
      type: Boolean,
      default: true,
    },
    showEnableSectionHeader: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      sectionConfig,
      defaultValue: sectionConfig.defaultValue,
      activeName_: 'layoutStructure',
    };
  },
  computed: {
    isInnerPage() {
      let activePagePartials = this.$store.getters['page/activePagePartials'];
      let headerId = _.get(activePagePartials, 'header.id', false);
      let partialsById = this.$store.getters['partials/byId'];
      let frontPageHeader = _.find(partialsById, { name: 'header_front_page' });
      return headerId != _.get(frontPageHeader, 'id', false);
    },
    topBarModelId() {
      return _.get(this.model, 'slots.topBar[0].id');
    },
    topBarWidth() {
      let result = this.getProp('width', null, { nodeId: this.topBarModelId });
      return result;
    },
  },
  methods: {
    selectTopBar() {
      const topBarId = _.get(this.model, 'slots.topBar[0].id');
      this.select(topBarId);
    },
    setTopBarWidth($event) {
      this.setProp('width', $event, { nodeId: this.topBarModelId });
    },
    changeShowTopBar(value) {
      if (value) {
        let currentTopBar = _.get(this.selection, 'slots.topBar', []);
        if (!currentTopBar || !currentTopBar.length) {
          insertElement(topBarDefaultElement, {
            parentId: this.selection.id,
            slot: 'topBar',
          });
        }
      }

      this.setProp('showTopBar', value);
    },
    handleOverlapChange($event) {
      const overlapHelper = new OverlapHelper(this);
      if ($event) {
        overlapHelper.handleOverlapOn();
      } else {
        overlapHelper.handleOverlapOff();
      }
      this.setProp('overlap', $event);
    },
    loadFrontPageNavigation() {
      let partialsById = this.$store.getters['partials/byId'];
      let frontPageHeader = _.find(partialsById, { name: 'header_front_page' });
      if (frontPageHeader) {
        let data = _.get(frontPageHeader, 'data', {});
        let headerJson = JSON.parse(data.json);
        let navigation = _.find(headerJson.children, {
          name: 'hop-navigation',
        });

        if (navigation) {

          let parentId = this.parentModel.id;
          let index = _.findIndex(this.parentModel.children, {
            id: this.modelId,
          });

          this.$store.dispatch('page/ADD_NODE', {
            parentId,
            index,
            element: navigation,
          });

          this.$store.dispatch('page/DELETE_NODE', {
            id: this.modelId,
          });

          let id = _.get(this.parentModel, `children[${index}].id`, false);
          if (id) {
            this.$store.dispatch('page/SET_SELECTED_NODE', id);
          }
        }
      }
    },
  },
};
</script>

<style scoped>
.full-width {
  width: 100%;
}
</style>
