<template>
  <div
    v-shortkey="shortkeys"
    :style="style"
    :class="{'focused':hasSelection}"
    class="cover"
    @shortkey="shortkeysHandlers">

    <sidebar
      v-show="hasSelection"
      class="sidebar"/>

    <sidebar-presets-list v-if="showPresetsPanel"/>
    <add-panel :active="shouldShowAddPanel"/>
    <div>
      <wordpress-pages-panel v-if="shouldRenderPagesPanel"/>
    </div>
    <wordpress-title-section/>
    <wordpress-preview-button/>
    <wordpress-pages-button/>
    <wordpres-undo-redo-buttons/>
    <polylang-popup/>
    <colibri-tour :sidebar-mounted="sidebarMounted"/>
    <user-section-save-dialog/>
    <upgrade-to-pro-popup/>
  </div>
</template>
<script>
import Sidebar from './components/sidebar/Sidebar';
import WordpressPagesPanel from '@/components/page-frame/wordpress-pages-panel-files/WordpressPagesPanel';
import WordpressPagesButton from '@/components/page-frame/wordpress-pages-panel-files/WordpressPagesButton';
import WordpresUndoRedoButtons from '@/components/page-frame/wp-top-buttons/WordpressUndoRedoButtons';
import { ShortkeysMixin } from '@/common/utils/shortkeys';
import ColibriTour from '@/components/page-frame/ColibriTour';
import WordpressPreviewButton from '@/components/page-frame/wp-top-buttons/WordpressPreviewButton';
import WordpressTitleSection from '@/components/page-frame/WordpressTitleSection';
import AutoFocusMixin from '@/common/mixins/auto-focus';

import UpgradeToProPopup from '@/components/page-frame/UpgradeToProPopup';

import SidebarPresetsList from '@/components/sidebar/PresetsListPanel';
import AddPanel from '@/components/sidebar/add-panel/AddPanel';
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';
import PolylangPopup from '@/components/page-frame/PolylangPopup';
import UserSectionSaveDialog from '@/components/page-frame/UserSectionsSaveDialog';

export default {
  name: 'SidebarApp',
  components: {
    UserSectionSaveDialog,
    PolylangPopup,
    AddPanel,
    SidebarPresetsList,
    WordpressTitleSection,
    WordpressPreviewButton,
    ColibriTour,
    WordpressPagesButton,
    WordpressPagesPanel,
    WordpresUndoRedoButtons,
    Sidebar,
    UpgradeToProPopup,
  },
  mixins: [ShortkeysMixin, AddPanelMixin, AutoFocusMixin],
  data() {
    return {
      sidebarMounted: false,
      shouldRenderPagesPanel: false,
    };
  },
  computed: {
    sidebarWPCustomizerParentType() {
      let items = this.$store.getters['ui/sidebarMenuItems'];
      let panel = 'panel';
      let generalSettingsPanel = 'generalSettingsPanel';
      return {
        [items.optionsMenu]: panel,
        [items.typographyMenu]: generalSettingsPanel,
        [items.colorPalettesMenu]: generalSettingsPanel,
        [items.spacingMenu]: generalSettingsPanel,
        [items.effectsMenu]: generalSettingsPanel,
      };
    },
    useAdvancedUi() {
      return this.$store.getters['ui/useAdvancedUi'];
    },

    simpleComponents() {
      return this.$store.getters['ui/simpleComponents'];
    },

    showPresetsPanel() {
      let options = this.$store.getters['ui/showPresetsPanel'];
      return options;
    },
    style() {
      return {};
    },

    dragging() {
      return this.$store.getters['ui/dragging'];
    },
    shouldShowAddPanel() {
      return this.$store.getters['ui/showAddPanel'] && !this.dragging;
    },
    showWordpressPagesPanel() {
      return this.$store.getters['ui/showWordpressPagesPanel'];
    },
    hasSelection() {
      let sel = this.$store.getters['page/selectedNodeId'];
      if (this.useAdvancedUi) {
        return sel != -1;
      }
      return sel != -1;
    },
  },
  watch: {
    hasSelection(value) {
      let parentType = this.sidebarWPCustomizerParentType[
        this.$store.getters['ui/activeSidebarMenu']
      ];
      if (value) {
        this.$wp.moveCustomizerIn(parentType);
      } else {
        this.$wp.moveCustomizerOut(parentType);
      }
    },
    showWordpressPagesPanel(newValue) {
      if (newValue) {
        this.shouldRenderPagesPanel = true;
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.sidebarMounted = true;
      this.checkForAutoFocus();
    });
    this.addElementsControl();
    this.loadUserPresets();
  },
  methods: {
    loadUserPresets() {
      let usersCustomSections = this.$wp.data('blockCustomPresets', []);
      this.$store.dispatch('content/LOAD_USER_TEMPLATES', usersCustomSections);
    },
    showAddPanel(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      this.toggleAddPanel();
    },
    addElementsControl() {
      var addElement = top
        .jQuery('.toolbar-title-container .toolbar-title-add')
        .clone()
        .addClass('wp-colibri-add-elements');
      top.jQuery('.panel-meta .accordion-section-title').append(addElement.clone());
      top
        .jQuery('.customize-pane-child.accordion-section-content h3')
        .append(addElement.clone());

      top.jQuery('.wp-colibri-add-elements').on('click', this.showAddPanel);
    },
  },
};
</script>


<style lang="scss" scoped>
.cover {
  width: 100%;
  overflow: hidden;
  transition: 0.18s transform cubic-bezier(0.645, 0.045, 0.355, 1);
  transform: translateX(100%);
  min-height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
}

.cover.focused {
  transform: translateX(0%);
}

.sidebar {
  position: absolute;
}
</style>
