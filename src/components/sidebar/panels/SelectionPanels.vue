<template>
  <div class="colibri-selection-panel">
    <div>
      <div class="row no-gutters toolbar-title-container">
        <div class="col-12">
          <div class="h-row no-gutters align-items-stretch">
            <div
              class="toolbar-title-icon toolbar-title-back align-items-center d-inline-flex"
              @click="noSelection">
              <svgicon name="font-awesome/angle-left"/>
            </div>

            <div class="col-title h-col">
              <span class="toolbar-title-text-default">You are customizing
              </span>
              <span class="toolbar-title-text">{{ toolbarTitle }}
              </span>
            </div>

            <el-tooltip content="Add content">
              <el-button
                class="wp-colibri-add-elements toolbar-title-add
      colibri-button-color--primary "
                @click="showAddPanel">
                <svgicon name="font-awesome/plus"/>
              </el-button>
            </el-tooltip>

          </div>
        </div>
      </div>
    </div>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.typographyMenu)"
      class="tabs  sidebar-container tabs-typography"
      type="border-card">
      <typography-panel
        v-if="menuIsActive(menuItems.typographyMenu)"
        v-bind="typographyPanelParams"/>
    </el-tabs>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.multilanguageMenu)"
      class="tabs  sidebar-container tabs-multilanguage"
      type="border-card">
      <multilanguage-panel v-if="menuIsActive(menuItems.multilanguageMenu)"/>
    </el-tabs>
    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.templatesMenu)"
      class="tabs  sidebar-container tabs-templates"
      type="border-card">
      <templates-panel v-if="menuIsActive(menuItems.templatesMenu)"/>
    </el-tabs>
    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.spacingMenu)"
      class="tabs  sidebar-container tabs-spacing"
      type="border-card">
      <general-spacing-panel v-if="menuIsActive(menuItems.spacingMenu)"/>
    </el-tabs>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.effectsMenu)"
      class="tabs  sidebar-container tabs-effects"
      type="border-card">
      <general-effects-panel v-if="menuIsActive(menuItems.effectsMenu)"/>
    </el-tabs>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.colorPalettesMenu)"
      class="tabs  sidebar-container tabs-color"
      type="border-card">
      <color-palettes-panel v-if="menuIsActive(menuItems.colorPalettesMenu)"/>
    </el-tabs>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.googleFonts)"
      class="tabs  sidebar-container tabs-google-fonts"
      type="border-card">
      <google-fonts-panel
        v-if="menuIsActive(menuItems.googleFonts)" />
    </el-tabs>

    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.optionsMenu)"
      v-model="activeTab"
      class="tabs sidebar-container tabs-options"
      type="border-card">

      <selection-presets :selection="simplifyedSelection"/>

      <el-tab-pane
        :label="optionsTab.content.label"
        :name="optionsTab.content.value">
        <div
          slot="label"
          class="sidebar-tabs-label">
          <svgicon
            :width="iconsSize"
            :height="iconsSize"
            name="font-awesome/pencil-alt"/>
          <div>{{ optionsTab.content.label }}</div>
        </div>
        <content-panel :selection-model="simplifyedSelection"/>
      </el-tab-pane>


      <el-tab-pane
        v-if="useAdvancedUi"
        :label="optionsTab.style.label"
        :name="optionsTab.style.value">
        <div
          slot="label"
          class="sidebar-tabs-label">
          <svgicon
            :width="iconsSize"
            :height="iconsSize"
            name="font-awesome/paint-brush"/>
          <div>{{ optionsTab.style.label }}</div>
        </div>
        <basic-style-panel :selection-model="simplifyedSelection"/>
      </el-tab-pane>


      <el-tab-pane
        v-if="useAdvancedUi"
        :label="optionsTab.advanced.label"
        :name="optionsTab.advanced.value">
        <div
          slot="label"
          class="sidebar-tabs-label">
          <svgicon
            :width="iconsSize"
            :height="iconsSize"
            name="font-awesome/cogs"/>
          <div>{{ optionsTab.advanced.label }}</div>
        </div>
        <advanced-panel :selection-model="simplifyedSelection"/>
      </el-tab-pane>

    </el-tabs>
    <div v-else>
      <el-tabs
        v-show="menuIsActive(menuItems.optionsMenu)"
        v-model="activeTab"
        class="tabs sidebar-container easy-mode-sidebar-container"
        type="border-card">
        <el-tab-pane
          :label="optionsTab.content.label"
          :name="optionsTab.content.value">
          <div
            slot="label"
            class="sidebar-tabs-label">
            <svgicon
              :width="iconsSize"
              :height="iconsSize"
              name="font-awesome/pencil-alt"/>
            <div>{{ optionsTab.content.label }}</div>
          </div>
          <content-panel :selection-model="simplifyedSelection"/>
        </el-tab-pane>
        <el-tab-pane
          :label="optionsTab.style.label"
          :name="optionsTab.style.value">
          <div
            slot="label"
            class="sidebar-tabs-label">
            <svgicon
              :width="iconsSize"
              :height="iconsSize"
              name="font-awesome/paint-brush"/>
            <div>{{ optionsTab.style.label }}</div>
          </div>
          <basic-style-panel :selection-model="simplifyedSelection"/>
        </el-tab-pane>
      </el-tabs>
    </div>
    <global-icon-picker v-if="shouldRenderIconPicker"/>
    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.wpmu_security)"
      class="tabs sidebar-container tabs-wpmu-security"
      type="border-card">
      <wpmu-security-panel v-if="menuIsActive(menuItems.wpmu_security)"/>
    </el-tabs>
    <el-tabs
      v-if="useAdvancedUi"
      v-show="menuIsActive(menuItems.wpmu_performance)"
      class="tabs sidebar-container tabs-wpmu-performance"
      type="border-card">
      <wpmu-performance-panel v-if="menuIsActive(menuItems.wpmu_performance)"/>
    </el-tabs>
  </div>

</template>

<script>
import ContentPanel from './ContentPanel';
import BasicStylePanel from './BasicStylePanel';
import HButton from '../../controls/Button';
import { optionsTab } from './config';
import _ from '@/common/utils/lodash';
import '@/assets/sidebar-vue-svg-icons/font-awesome/pencil-alt';
import '@/assets/sidebar-vue-svg-icons/font-awesome/paint-brush';
import '@/assets/sidebar-vue-svg-icons/font-awesome/cogs';
import MediaSelector from '@/components/sidebar/panels/common/Media';
import { getComponentData } from '@/page-components/base/register/components';
import SelectionPresets from '@/components/sidebar/panels/presets/SelectionPresets';
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';

const AdvancedPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './Advanced'),
});

const GlobalIconPicker = () => ({
  component: import(/* webpackChunkName: "panels" */ '@/components/controls/GlobalIconPicker'),
});

const ColorPalettesPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './color-pallets/ColorPalettesPanel'),
});

const GeneralSpacingPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './GeneralSpacingPanel'),
});

const GeneralEffectsPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './GeneralEffectsPanel'),
});

const TypographyPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './TypographyPanel'),
});

const MultilanguagePanel = () => ({
    component: import(/* webpackChunkName: "panels" */ './MultilanguagePanel'),
});

const GoogleFontsPanel = () => ({
  component: import(/* webpackChunkName: "panels" */ './GoogleFontsPanel'),
});


const TemplatesPanel = () => ({
    component: import(/* webpackChunkName: "panels" */ './TemplatesPanel'),
});
  const WpmuSecurityPanel = () => ({
    component: import(/* webpackChunkName: "panels" */ './WPMUSecurityPanel'),
  });
  const WpmuPerformancePanel = () => ({
    component: import(/* webpackChunkName: "panels" */ './WPMUPerformancePanel'),
  });
const elementsWithLayoutTabName = ['hop-row', 'hop-column', 'hop-section'];

export default {
  name: 'SelectionPanels',
  components: {
      WpmuSecurityPanel,
      WpmuPerformancePanel,
      MultilanguagePanel,
    SelectionPresets,
    GeneralSpacingPanel,
    GeneralEffectsPanel,
    GlobalIconPicker,
    MediaSelector,
    HButton,
    BasicStylePanel,
    ContentPanel,
    AdvancedPanel,
    TypographyPanel,
    ColorPalettesPanel,
    GoogleFontsPanel,
      TemplatesPanel,
  },
  mixins:[AddPanelMixin],

  data: () => ({
    shouldRenderIconPicker: false,
    showComponents: false,
    activeMenu: 'optionsMenu',
    activeTab: optionsTab.content.value,
    optionsTab,
    iconsSize: '16',
    sidebarWPCustomizerParentType: {
      optionsMenu: 'panel',
    },
    simplifyedSelection: null,
  }),

  computed: {
    iconPickerOptions() {
      return this.$store.getters['ui/iconPickerOptions'];
    },
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },
    selectedNodeId() {
      return this.$store.getters['page/selectedNodeId'];
    },
    menuItems() {
      return this.$store.getters['ui/sidebarMenuItems'];
    },
    menuOptions() {
      return this.$store.getters['ui/sidebarMenuOptions'];
    },
    activeSidebarMenu() {
      return this.$store.getters['ui/activeSidebarMenu'];
    },
    allNodesById() {
      return this.$store.getters['page/allNodesById'];
    },

    componentTitle() {
      let name = _.get(this.simplifyedSelection, 'name', '');
      let title = getComponentData(name, 'title', false);
      if (!title) {
        title = getComponentData(
          name,
          'element.label',
          this.componentTitleFromName(name),
        );
      }
      return title;
    },
    toolbarTitle() {
      let title = '';

      switch (this.activeSidebarMenu) {
        case this.menuItems.addMenu:
          title = 'Add Elements';
          break;
        case this.menuItems.optionsMenu:
          title = this.componentTitle;
          break;
        case this.menuItems.typographyMenu:
          title = 'Global Typography';
          break;
        case this.menuItems.colorPalettesMenu:
          title = 'Global Color Scheme';
          break;
        case this.menuItems.spacingMenu:
          title = 'Global Spacing';
          break;
        case this.menuItems.effectsMenu:
          title = 'Global Effects';
          break;
          case this.menuItems.multilanguageMenu:
              title = 'Multilanguage';
              break;
          case this.menuItems.templatesMenu:
              title = 'Templates';
              break;

          case this.menuItems.googleFonts:
              title = 'Google Fonts Settings';
              break;
          case this.menuItems.wpmu_performance:
            title = 'Performance Settings';
            break;
          case this.menuItems.wpmu_security:
            title = 'Security Settings';
            break;
      }

      return title;
    },
    typographyPanelParams() {
      return {
        ..._.get(
          this.$store.getters['ui/sidebarMenuOptions'],
          this.menuItems.typographyMenu,
          {},
        ),
      };
    },
  },
  watch: {
    iconPickerOptions(value) {
      if (value) {
        this.shouldRenderIconPicker = true;
      }
    },
    allNodesById(value, oldValue) {
      this._allNodesById = { ...value };
    },
    menuOptions(options) {
      if (options.optionsMenu && options.optionsMenu.tab) {
        this.activeTab = options.optionsMenu.tab;
      }
    },

    selectedNodeId: {
      immediate: true,
      handler(id) {
        let newSelection = this.getNodeById(id);
        let oldSelectionName = _.get(this.simplifyedSelection, 'name');
        let newSelectionName = _.get(newSelection, 'name');
        this.changeActiveTab(newSelectionName, oldSelectionName);
        this.simplifyedSelection = this.simplifySelection(newSelection);
      },
    },

    activeTab(newTab, oldTab) {
      if (newTab !== oldTab) {
        this.resetState();
        this.handleChangeOptionsTab(newTab);
      }
    },
  },

  methods: {
    showAddPanel(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.toggleAddPanel();
    },
    componentTitleFromName(name) {
      let title = _.kebabCase(name.replace(/hop/i, '')).split('-');
      let items = _.map(title, item => {
        return _.pascalCase(item);
      });
      return items.join(' ');
    },
    getNodeById(nodeId) {
      return _.get(this._allNodesById, nodeId);
    },
    changeActiveTab(newSelectionName, oldSelectionName) {
      const menuOptionsTab = _.get(
        this.menuOptions,
        `${this.menuItems.optionsMenu}.tab`,
      );
      let activeTab = this.optionsTab.content.value;
      if (menuOptionsTab) {
        activeTab = menuOptionsTab;
      }
      if (newSelectionName !== oldSelectionName) {
        this.activeTab = activeTab;
      }
      if (elementsWithLayoutTabName.includes(newSelectionName)) {
        this.optionsTab.content.label = 'Layout';
      } else {
        this.optionsTab.content.label = 'Content';
      }
    },
    simplifySelection(model) {
      return model;
      let simple = _.omit(model, 'children');
      simple.children = [];

      let children = _.get(model, 'children', []);
      _.each(children, child => {
        simple.children.push(_.omit(child, 'children'));
      });


      return _.cloneDeep(simple);
    },
    noSelection() {
      if (!this.menuIsActive(this.menuItems.optionsMenu)) {
        this.$store.dispatch('page/BACK_TO_GENERAL_SETTINGS_PANEL');
      } else {
        this.$store.dispatch('page/SET_SELECTED_NODE', -1);
      }
    },
    menuIsActive(menuName) {
      return this.activeSidebarMenu === menuName;
    },
    setActiveMenu(menuName, options) {
      if (menuName === this.menuItems.addMenu) {
        this.openAddPanelInComponentsState();
      }
      this.$store.dispatch('ui/openSidebarMenuItem', {
        name: menuName,
        options,
      });
    },
    handleChangeOptionsTab(tab) {
      this.$store.dispatch('ui/setSidebarOptionsMenuTab', { tab });
    },
    resetState() {
      this.$store.dispatch('ui/setStateForComponent', {
        id: this.selectionId != -1 ? this.selectionId : null,
        state: '',
      });
    },
  },
};
</script>

<style scoped>
.colibri-selection-panel,
.colibri-selection-panel * {
  box-sizing: border-box;
}
</style>
