<template>
  <div
    v-click-outside="hidePanel"
    v-show="active"
    class="sidebar-popover-container add-elements-base-panel-container add-elements-base-panel-position
    add-sections-panel-container">
    <div class="add-elements-header">
      <div class="add-elements-title-container">
        <div class="h-row no-gutters">
          <div class="h-col d-flex align-items-center">
            <div class="add-elements-title">
              Add content
            </div>
          </div>
          <div class="h-col-auto d-flex align-items-center">
            <svgicon
              class="add-element-close-container"
              name="font-awesome/times-circle"
              width="16"
              height="16"
              @click="hidePanel"/>
          </div>
        </div>
      </div>
    </div>

    <el-tabs
      v-model="activeTab"
      :stretch="true"
      class="colibri-add-panel-tabs"
      type="border-card">
      <el-tab-pane
        label="Blocks"
        name="add-sections">
        <add-sections-list :state="addSectionsState"/>
      </el-tab-pane>
      <el-tab-pane
        label="Components"
        name="add-components">
        <elements-list :state="addComponentsState"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import AddSectionsList from '@/components/sidebar/add-panel/AddSectionsList';
import ElementsList from '@/components/sidebar/add-panel/AddElementsList';
import ClickOutside from 'vue-click-outside';
import {
  AddPanelConfig,
  AddPanelMixin,
} from '@/components/sidebar/add-panel/config';
export default {
  name: 'AddPanel',

  directives: {
    ClickOutside,
  },
  components: { ElementsList, AddSectionsList },
  mixins: [AddPanelMixin],
  props: {
    active: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      activeTabInternal: '',
      iconsSize: '16',
      addComponentsState: {},
      addSectionsState: {},
    };
  },
  computed: {
    activeTab: {
      get() {
        return this.activeTabInternal || this.activeTabOnOpen;
      },
      set(value) {
        this.activeTabInternal = value;
      },
    },

    activeTabOnOpen() {
      return _.get(
        this.panelSettings,
        'activeTab',
        AddPanelConfig.Tabs.ADD_SECTIONS,
      );
    },

    panelSettings() {
      return this.$store.getters['ui/showAddPanel'];
    },
  },
  watch: {
    panelSettings() {
      this.activeTabInternal = '';
      this.updateStates();
    },
  },
  mounted() {
    document.querySelector('.wp-full-overlay-sidebar').appendChild(this.$el);
  },
  methods: {
    updateStates() {
      this.addComponentsState = _.get(
        this.panelSettings,
        ['states', AddPanelConfig.States.COMPONENTS],
        {},
      );
      this.addSectionsState = _.get(
        this.panelSettings,
        ['states', AddPanelConfig.States.SECTIONS],
        this.panelSettings ? { type: 'content' } : {},
      );
    },
    hidePanel() {
      if (this.active) {
        this.$store.dispatch('ui/showAddPanel', false);
      }
    },
  },
};
</script>

<style lang="scss">
.colibri-add-panel-tabs {
  overflow: hidden;
  height: calc(100% - 40px);

  > .el-tabs__content {
    overflow: hidden;
    height: calc(100% - 39px);
    > div {
      height: 100%;
    }
  }
}
</style>
