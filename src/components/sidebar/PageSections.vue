<template>
  <div class="page-sections sidebar-section-list">
    <div
      v-for="area in sortedAreaSections"
      v-if="showArea(area)"
      :key="area.name"
      class="page-sections-type">
      <div class="accordion-section-title d-flex align-items-center no-chevron">
        <div class="h-row no-gutters">
          <div class="h-col d-flex align-items-center">
            <div>{{ areaTitle(area.title) }}</div>
          </div>

          <div class="h-col-auto d-flex align-items-center template-options">
            <span
              v-if="!area.dynamic"
              class="page-section-action"
              title="Settings"
              @click="selectNode(area.name)">
              <svgicon
                class="page-section-icon-settings"
                name="font-awesome/cog"/>
            </span>
          </div>
          <div
            v-if="false && hasPresets(area.name)"
            class="h-col-auto d-flex align-items-center template-options">
            <reset-button
              class="replace-button"
              title="Replace"
              @click="showPresets(area.name)"/>
          </div>
          <div class="h-col-auto d-flex align-items-center">
            <span
              class="page-section-action"
              title="Add section"
              @click="showAreaSections(area.name)">
              <svgicon
                class="page-section-icon-add"
                name="font-awesome/plus"/>
            </span>
          </div>
        </div>
      </div>

      <div class="h-row no-gutters page-sections-list">
        <div class="h-col-12">
          <div
            v-sortable="areaOptions(area.name)"
            :class="['h-row', 'no-gutters','page-section-container', {'dragging': dragging}]">
            <div
              v-for="(section) in area.sections.children"
              :class="{'h-col-auto' : true, 'page-section-item' : true}"
              :data-id="section.id"
              :key="section.id"
              @mousedown="scrollTo(section.id);"
              @mouseenter="handleMouseoverSections(section)"
              @mouseleave="handleMouseoverSections({id:-1})">
              <div
                v-if="!area.dynamic"
                class="h-card">
                <div class="h-row no-gutters align-items-center">
                  <div class="h-col-auto page-section-actions page-sections-handle d-flex">
                    <span
                      class="page-section-action page-section-move"
                      title="Move">
                      <span
                        :style="{display: 'inline-flex'}"
                        class="page-section-action page-section-action-move"
                        v-html="customSvgIcons.iconMove"/>
                    </span>
                  </div>

                  <div class="h-col-auto">
                    <div
                      :class="getAttrsClasses(section.id)"
                      tabindex="0">
                      <pattern-input
                        :value="getLocalProp('name', '', { node: section })"
                        class="input-name"
                        @blur="changeNameInputFocus(section.id ,false)"
                        @change="setLocalProp('name', $event, { node: section });setSectionId($event, { node: section }, true )"
                        @focus="changeNameInputFocus(section.id, true)"/>

                      <label class="label-input-id">
                        <span
                          class="span-input-id">ID: #</span>
                        <pattern-input
                          :value="getLocalProp('attrs.id', '', { node: section })"
                          class="input-id"
                          @blur="changeIdInputFocus(section.id, false)"
                          @change="setSectionId($event, { node: section })"
                          @focus="changeIdInputFocus(section.id, true)"/>
                      </label>
                    </div>
                  </div>
                  <div
                    class="h-col col-settings"
                    @click="selectSection(section)"/>

                  <div class="h-col-auto page-section-actions d-flex align-items-center">
                    <span
                      v-if="canRemoveSection(section)"
                      class="page-section-action page-section-action-delete"
                      title="Remove"
                      @mousedown.prevent="removeSection(section, $event)">
                      <svgicon
                        height="16"
                        name="font-awesome/times-circle"
                        width="16"/>
                    </span>
                    <span
                      :class="classButtonToggleAnchor(section)"
                      :title="titleAnchorMenu(section)"
                      @mousedown.prevent="toogleAnchorMenu($event,section)">
                      <svgicon
                        height="16"
                        name="font-awesome/bars"
                        width="16"/>
                    </span>
                    <reset-button
                      v-if=" false && (section.name==='hop-navigation' || section.name ==='hop-hero')"
                      class="replace-button template-options page-section-action-replace"
                      title="Replace"
                      @click="showPresetsNavAndHeader(section.name, area.name)"/>
                    <span
                      class="page-section-action page-section-action-options"
                      title="Settings"
                      @click="selectSection(section)">
                      <svgicon
                        height="16"
                        name="font-awesome/cog"
                        width="16"/>
                    </span>
                  </div>
                </div>
              </div>
              <div
                v-else
                class="align-items-center d-flex h-card">
                <div
                  class="h-row no-gutters align-items-center">
                  <div
                    class="h-col col-input">
                    <label
                      :disabled="true"
                      class="input-name">
                      {{ getLocalProp('name', '', { node: section }) }}
                    </label>
                  </div>
                  <div class="h-col-auto page-section-actions d-flex align-items-center">
                    <span
                      class="page-section-action page-section-action-options"
                      title="Settings"
                      @click="selectSection(section)">
                      <svgicon
                        height="16"
                        name="font-awesome/cog"
                        width="16"/>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="!area.dynamic"
          class="h-row no-gutters">
          <div class="h-col-12">
            <div class="d-flex justify-content-end">
              <sidebar-add-button
                v-if="shouldShowAreaSections(area)"
                :class="['add-section-item', buttonsClassesByType(area.name)]"
                @click="showAreaSections(area.name)">{{ nameButtonSection(area.name) }}
              </sidebar-add-button>
              <sidebar-add-button
                v-else
                :class="['add-section-item', buttonsClassesByType(area.name)]"
                v-bind="addButtonBind(area.name)"
                icon-name="font-awesome/paint-brush"
                @click="showPresets(area.name)">{{ nameButtonSection(area.name) }}
              </sidebar-add-button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <template id="upgrade-to-pro-notice">
      <div class="upgrade-to-pro-container">
        <div class="pro-msg"> <h3>{{ $t('pro.try.msg') }}</h3></div>
        <div>
          <sidebar-button
            :round="false"
            :horizontal-padding="10"
            color="orange"
            @click="upgradeToPro">{{ $t('pro.upgrade.label') }}
          </sidebar-button>
          <sidebar-button
            :round="false"
            :horizontal-padding="10"
            color="blue"
            @click="tryOnline">{{ $t('pro.try.label') }}
          </sidebar-button>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import ClickOutside from 'vue-click-outside';
import _ from '@/common/utils/lodash';
import HButton from '@/components/controls/Button';
import '@/assets/sidebar-vue-svg-icons/internal/icon-move';
import customSvgIcons from '@/assets/custom-svg-icons/custom-svg-icons';
import TemplateOptions from '@/components/sidebar/partials/PartialOptions';
import { DataModifiersMethods } from '@/common/mixins/data-modifiers';
import InputWithDelay from '@/components/controls/InputWithDelay';
import PatternInput from '@/components/controls/PatternInput';
import SidebarAddButton from '@/components/controls/SidebarAddButton';
import ResetButton from '@/components/controls/ResetButton';
import getSlug from 'speakingurl';
import SectionHelper from '@/page-components/section/data/section-helper';
import Vue from 'vue';
import { loadPublicData } from '@/store/load';
import { AddPanelMixin } from '@/components/sidebar/add-panel/config';
import ShowAreaSectionsMixin from '@/components/sidebar/add-panel/mixins/show-area-section';
import SidebarButton from '@/components/controls/SidebarButton';
import { ProLinkMixin } from '@/common/mixins/pro-link';
export default {
  name: 'PageSections',
  components: {
    SidebarButton,
    TemplateOptions,
    HButton,
    InputWithDelay,
    PatternInput,
    SidebarAddButton,
    ResetButton,
  },
  directives: {
    ClickOutside,
  },
  mixins: [DataModifiersMethods, AddPanelMixin, ShowAreaSectionsMixin, ProLinkMixin],
  data() {
    return {
      idInputIsFocusedBySectionId: {},
      nameInputIsFocusedBySectionId: {},
      dragging: false,
    };
  },
  computed: {
    regExpSection() {
      return /[^\w_-]/g;
    },
    areaSections() {
      return this.$store.getters['page/areaSections'];
    },

    sortedAreaSections() {
      let sectionTypePosition = {
        header: 0,
        main: 1,
        sidebar: 2,
        footer: 3,
      };

      let areaSections = this.$store.getters['page/areaSections'];

      return areaSections.sort((areaA, areaB) => {
        return (
          sectionTypePosition[areaA.name] - sectionTypePosition[areaB.name]
        );
      });
    },
    rootIdsByArea() {
      return this.$store.getters['page/rootIdsByArea'];
    },
    sectionsListStyle() {
      return {
        height: '300px',
        'overflow-y': 'scroll',
        'overflow-x': 'hidden',
      };
    },

    hoveredSectionId() {
      return this.$store.getters['page/hoveredSectionId'];
    },
    selectedNode() {
      return this.$store.getters['page/selectedNode'];
    },
    selectedMedia() {
      return this.$store.getters['ui/selectedMedia'];
    },
    mountedData() {
       return this.$store.getters['mounted'];
    },
  },

  watch: {
    hoveredSectionId(id) {
      var old = document.querySelector(`.page-sections .hovered`);
      if (old) {
        old.classList.remove('hovered');
      }
      if (id != -1) {
        var el = document.querySelector(`.page-sections [data-id='${id}']`);
        if (el) {
          el.classList.add('hovered');
        }
      }
    },

    selectedMedia() {
      if (this.selectedNode == -1) {
        return;
      }
      this.$nextTick(() => {
        this.scrollTo(this.selectedNode);
      });
    },
  },
  beforeCreate() {
    loadPublicData();
  },
  created() {
    this.customSvgIcons = customSvgIcons;
    var self = this;
    this.wpBind = _.debounce(() => {
      self.areaSections.forEach(areaSection => {
        areaSection.sections.children.forEach(section => {
          let id = this.getLocalProp('attrs.id', '', { node: section });
          let exists = top.CP_Customizer.menu.anchorExistsInPrimaryMenu(id);
          this.setSessionProp('anchor', exists, { nodeId: section.id });
        });
      });
    }, 100);
  },
  mounted() {
    if (!this.isPreview) {
      let self = this;
      parent.wp.customize.bind('pane-contents-reflowed', self.wpBind);
      parent.wp.customize.bind('colibri-refresh-nav-menu', self.wpBind);

      this.moveProNotice();
    }
  },
  destroyed() {
    parent.wp.customize.unbind('pane-contents-reflowed', self.wpBind);
    parent.wp.customize.unbind('colibri-refresh-nav-menu', self.wpBind);
  },
  methods: {
    moveProNotice() {
      this.$nextTick(() => {
        let parent = document.querySelector(
          '#accordion-section-colibri_dummy_upgrade_to_pro',
        );

        jQuery(parent).empty();
        let noticeElement = document.querySelector('.upgrade-to-pro-container');
        if (noticeElement) {
          jQuery(parent).append(noticeElement);
        }
      });
    },
    upgradeToPro() {
      window.open(this.decorateProLink(this.$t('pro.link')), '_blank');
    },
    tryOnline() {
      window.open(this.decorateProLink(this.$t('pro.try.link')), '_blank');
    },
    addButtonBind(type) {
      let bind = {};
      if (type == 'header') {
        bind = {
          ...bind,
        };
      }
      return bind;
    },
    getAttrsClasses(sectionId) {
      let classes = ['col-input'];
      if (this.attrsInputsAreFocused(sectionId)) {
        classes.push('attrs-inputs-are-focused');
      }
      return classes;
    },
    attrsInputsAreFocused(sectionId) {
      return (
        _.get(this.idInputIsFocusedBySectionId, sectionId) ||
        _.get(this.nameInputIsFocusedBySectionId, sectionId)
      );
    },
    changeNameInputFocus(sectionId, value) {
      Vue.set(this.nameInputIsFocusedBySectionId, sectionId, value);
    },
    changeIdInputFocus(sectionId, value) {
      Vue.set(this.idInputIsFocusedBySectionId, sectionId, value);
    },
    shouldShowAreaSections(area) {
      return ['content', 'main', 'sidebar'].indexOf(area.name) != -1;
    },
    nameButtonSection(name) {
      switch (name) {
        case 'header':
        case 'footer':
          return `Choose ${name} design`;
        case 'content':
        case 'main':
          return 'Add predesigned block';
        default:
          return 'Add predesigned block';
      }
    },
    buttonsClassesByType(name) {
      let postfix = name === 'main' ? 'content' : name;
      let cls = [`add-section-button-${postfix}`];
      if (name == 'header') {
        cls.push('colibri-button-color--orange');
      }
      return cls;
    },
    classButtonToggleAnchor(section) {
      let classes = ['page-section-action', 'page-section-add-menu'];
      classes = classes.concat(this.getClassToggle(section));
      return classes;
    },
    setSectionId(newId, options, updateMenuTitle = false) {
      let slug = getSlug(newId);
      slug = SectionHelper.getUniqueSlug(slug);

      let old_slug = this.getLocalProp('attrs.id', false, options);

      this.setLocalProp('attrs.id', slug, options);

      let exists_in_menu = top.CP_Customizer.menu.anchorExistsInPrimaryMenu(
        old_slug,
      );
      if (old_slug && exists_in_menu) {
        let anchorOptions = {
          anchor: slug,
          title: this.getLocalProp('name', newId, options),
        };

        if (updateMenuTitle) {
          anchorOptions.title = newId;
        }

        top.CP_Customizer.menu.updatePrimaryMenuAnchor(old_slug, anchorOptions);
      }
    },
    areaTitle(key) {
      return _.upperFirst(key);
    },
    onReorder(event) {
      this.$store.dispatch('page/REORDER_NODE', {
        element: event.item.dataset['id'],
        newIndex: event.newIndex,
        oldIndex: event.oldIndex,
      });
    },
    selectSection(section) {
      this.$store.dispatch('page/SET_SELECTED_NODE', section.id);
    },
    canRemoveSection(section) {
      return !section.disabledUi;
    },
    removeSection(section) {
      let anchor = this.getLocalProp('attrs.id', '', { node: section });
      this.$store.dispatch('page/DELETE_NODE', { id: section.id }).then(() => {
        top.CP_Customizer.menu.removeAnchorFromPrimaryMenu(anchor);
      });
    },
    isSectionInMenu(section) {
      let id = this.getLocalProp('attrs.id', '', { node: section });
      let exists = top.CP_Customizer.menu.anchorExistsInPrimaryMenu(id);
      return this.getSessionProp('anchor', exists, { nodeId: section.id });
    },
    titleAnchorMenu(section) {
      let anchor = this.isSectionInMenu(section);
      if (!anchor) {
        return 'Add to menu';
      }
      return 'Remove from menu';
    },
    toogleAnchorMenu(event, section) {
      event.stopImmediatePropagation();
      let id = this.getLocalProp('attrs.id', '', { node: section });
      let name = this.getLocalProp('name', '', { node: section });
      let anchor = this.isSectionInMenu(section);
      if (!anchor) {
        top.CP_Customizer.menu.addAnchorToPrimaryMenu(id, name);
        this.setSessionProp('anchor', true, { nodeId: section.id });
      } else {
        top.CP_Customizer.menu.removeAnchorFromPrimaryMenu(id);
        this.setSessionProp('anchor', false, { nodeId: section.id });
      }
    },
    getClassToggle(section) {
      let anchor = this.isSectionInMenu(section);
      if (anchor) {
        return 'valid-anchor';
      } else {
        return 'invalid-anchor';
      }
    },
    areaOptions(name) {
      return {
        group: {
          name: 'section-list-' + name,
        },
        forceFallback: true,
        sort: true,
        handle: '.page-sections-handle',
        ghostClass: 'page-sections-sortable-ghost',
        onStart: this.onDragStart,
        onUpdate: this.onReorder,
        onEnd: this.onDragEnd,
      };
    },
    onDragStart() {
      this.dragging = true;
    },
    onDragEnd() {
      this.dragging = false;
    },
    isMounted(area) {
      return area && _.has(this.mountedData, area.name);
    },
    showArea(area) {
      if (!_.isEmpty(area) && !area.dynamic && this.isMounted(area)) {
        return true;
      }
      return false;
    },

    areaRootId(name) {
      let id = _.get(this.rootIdsByArea, name, -1);
      return id;
    },

    hasPresets(name) {
      if (name == 'header' || name == 'footer') {
        return true;
      }
      return false;
    },

    selectNode(type) {
      this.$store.dispatch('page/SET_SELECTED_NODE', this.areaRootId(type));
    },

    showPresets(type, parentType = '') {
      this.openAddPanelInSectionsState({
        type,
        parentId: this.areaRootId(type) || this.areaRootId(parentType),
        selectionId: this.selection ? this.selection.id : -1,
        filter(item) {
          type = type.replace('hop-navigation', 'navigation');
          type = type.replace('hop-hero', 'hero');
          return item.component == `hop-${type}`;
        },
      });
    },

    showPresetsNavAndHeader(type, parentType = '') {
      this.openAddPanelInSectionsState({
        type: 'header',
        parentId: this.areaRootId(type) || this.areaRootId(parentType),
        selectionId: this.selection ? this.selection.id : -1,
        filter(item) {
          type = type.replace('hop-navigation', 'navigation');
          type = type.replace('hop-hero', 'hero');
          return item.component == `hop-${type}`;
        },
      });
    },
    handleMouseoverSections(section) {
      this.$colibri.setHoveredNode(section);
    },

    scrollTo(id) {
      this.$iframe.scrollTo(id);
    },
  },
};
</script>

<style lang="scss" scoped>
.col-settings {
  height: 28px;
  cursor: pointer;
}

.page-section-icon-settings:hover,
.page-section-icon-add:hover {
  fill: $theme-controls-primary-color;
}

.col-input {
  position: relative;
  width: 110px;

  .input-id {
    font-size: 12px;
    border: 0;
    padding: 5px 0;
    background: transparent;
    width: 100%;
    border-bottom: 1px solid transparent;

    &:focus {
      outline: unset;
      border-bottom-color: $theme-controls-primary-color;
    }
  }

  .input-name {
    font-size: 12px;
    border: 0;
    width: 100%;
    padding: 5px 0;
    background: transparent;
    border-bottom: 1px solid transparent;

    &:focus {
      outline: unset;
      border-color: $theme-controls-primary-color;
    }
  }

  .label-input-id {
    width: 100%;
    display: none;
    cursor: auto;
    align-items: baseline;
  }

  .span-input-id {
    height: 100%;
    display: flex;
    align-items: center;
    font-size: 12px;
    white-space: nowrap;
  }

  &.attrs-inputs-are-focused {
    .label-input-id {
      display: flex;
    }

    .input-name {
      border-color: #000;

      &:focus {
        border-color: $theme-controls-primary-color;
      }
    }
  }
}

.page-section-item {
  min-height: 40px;
  margin-left: 17px;
  margin-right: 17px;
  margin-top: 5px;
  display: inline-block;
  width: calc(100% - 34px);
  -webkit-box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.1);
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.1);
  border: 1px solid transparent;
}

.section-hover,
.page-section-item:hover,
.page-section-item.hovered {
  border: solid 1px $theme-controls-primary-color;
}

.add-section-item {
  margin-top: 10px;
  text-transform: uppercase !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  flex-grow: 1;
  margin-left: 17px;
  margin-right: 17px;
  padding-top: 7px !important;
  padding-bottom: 7px !important;
  border-radius: 3px !important;
  justify-content: center;
}

.page-sections-handle {
  padding-right: 7px;
}

.add-section-item-text {
  font-family: $sidebar-font-family;
  font-size: 13px;
  line-height: 15px;
}

.page-sections-type {
  padding-left: 0;
  padding-right: 0;
  margin-top: 0px;
  margin-bottom: 20px;
}

.template-options {
  margin-right: 7px;
}

.page-section-action {
  fill: #b9c8dd;
  margin-right: 7px;
  cursor: pointer;
  display: inline-flex;
}

.page-section-container:not(.dragging) {
  .section-hover,
  .page-section-item:hover,
  .page-section-item.hovered {
    .h-card {
      background: $theme-controls-primary-color-background;
    }

    .page-section-action-delete {
      fill: #ff4040;
    }

    .page-section-action-options {
      fill: $theme-controls-primary-color;
    }

    .page-section-action.valid-anchor {
      background-color: #00bf87;
    }

    .page-section-action.invalid-anchor {
      background-color: #f79007;
    }
  }
}

.page-section-action-move {
  cursor: move;
}

.page-section-action:last-child {
  margin-right: 0px;
}

.page-sections-list {
  margin: 0;
}

.pro-msg {
  font-size: 13px;
  line-height: 1.9;
  font-weight: 500;
  margin-bottom: 10px;

  h3 {
    margin: 0;
    font-weight: 500;
  }
}

.h-card {
  padding-top: 5px;
  padding-bottom: 5px;
  padding-left: 7px;
  padding-right: 7px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.1);
  background-color: white;
  height: 100%;
}

.accordion-section-title {
  font-family: $sidebar-font-family;
  font-size: 14px;
  padding-left: 14px;
  padding-right: 18px;
  line-height: 21px;
  font-weight: 600;
  color: #131313 !important;
  height: 40px;
  background-color: #ffffff;
  border-top: 1px solid #ddd;
  border-left-color: white !important;
}

.sidebar-section-list {
  background-color: #eeeeee;
  border: solid 1px #e4e7ed;
  border-right: none;
}

.upgrade-to-pro-container {
  margin-top: 10px;
  background-color: white;
  padding: 15px;
  text-align: center;
  border-top: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
}

.page-section-move {
  cursor: move;
}

.replace-button {
  color: #b9c8dd;
}

.h-card .page-section-action-delete,
.h-card .page-section-action.invalid-anchor,
.h-card .page-section-action-replace {
  visibility: hidden;
  opacity: 0;
  transition: visibility 0.5s, opacity 0.5s linear;
}

.h-card:hover .page-section-action-delete,
.h-card:hover .page-section-action.invalid-anchor,
.h-card:hover .page-section-action-replace {
  visibility: visible;
  opacity: 1;
}

.page-section-add-menu {
  padding: 3px;
  fill: white;
  background-color: #b9c8dd;
  width: 16px;
  height: 16px;
  border-radius: 100%;
}
</style>
