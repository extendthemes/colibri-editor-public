import './common.js';
import './common/wordpress';

import Vue from 'vue';
import SidebarApp from './SidebarApp';
import store from './store';
import SidebarSectionsList from '@/SidebarSectionsList';
import _ from '@/common/utils/lodash';

import { registerVueProperty, removeEmpty } from '@/common/utils';

import '@/page-components/index.ui';
import '@/common/libraries/sidebar';
import '@/assets/index.scss';

import DataModifiers from '@/common/mixins/data-modifiers';
import { menuInit } from '@/page-components/menu/init';
import { logoInit } from '@/page-components/logo/init';
import '@/assets/sidebar-vue-svg-icons';

import Sortable from '@/common/libraries/sortablejs';

if (window.COLIBRI_USE_SIMPLIFIED_UI) {
  store.dispatch('ui/useAdvancedUi', false);
}

Vue.directive('sortable', {
  inserted(el, binding) {
    if (Sortable && binding.value) {
      el.sortableInstance = Sortable.create(el, binding.value || {});
    }
  },
  unbind(el) {
    el.sortableInstance.destroy();
    el.sortableInstance = null;
  },
});

import { ColibriApp } from '@/apps/main/app';
import { i18n } from '@/common/strings/i18n';

let sidebar = new Vue({
  errorCaptured: err => {
    console.error(err.stack);
  },
  store,
  i18n,
  components: { SidebarApp },
  mixins: [DataModifiers],
  computed: {
    pages() {
      return this.$store.getters['content/pages'];
    },
    menuItems() {
      return this.$store.getters['ui/sidebarMenuItems'];
    },
  },
  methods: {
    afterLoadCallback() {
      try {
        menuInit();
        logoInit();
      } catch (e) {
        console.error(e);
      }
    },
    setActiveMenu(menuName, options) {
      let nodes = this.$store.getters['page/headerNodes'].children;
      if (!nodes.length) {
        nodes = this.$store.getters['page/pageNodes'].children;
      }
      let node = this.$store.getters['page/pageNodes'];
      if (nodes.length) {
        node = nodes[0];
      }
      this.$store.dispatch('page/SET_SELECTED_NODE', node.id);
      this.$store.dispatch('ui/openSidebarMenuItem', {
        name: menuName,
        options,
      });
    },
    selectPanel(panel) {
      switch (panel) {
        case 'typography':
          this.setActiveMenu(this.menuItems.typographyMenu);
          break;
        case 'multilanguage':
          this.setActiveMenu(this.menuItems.multilanguageMenu);
          break;
        case 'templates':
          this.setActiveMenu(this.menuItems.templatesMenu);
          break;
        case 'colors':
          this.setActiveMenu(this.menuItems.colorPalettesMenu);
          break;
        case 'spacing':
          this.setActiveMenu(this.menuItems.spacingMenu);
          break;
        case 'effects':
          this.setActiveMenu(this.menuItems.effectsMenu);
          break;
        default:
          if (this.menuItems[panel]) {
            this.setActiveMenu(this.menuItems[panel]);
          }
          break;
      }
    },
  },
  template: '<sidebar-app/>',
});

let sections = new Vue({
  store,
  i18n,
  components: { SidebarSectionsList },
  template: '<sidebar-sections-list/>',
});

store.watch(
  function(state) {
    return state.ui.selectedMedia;
  },
  function(value) {
    sidebar.$emit('device', value);
  },
);

sidebar.$on('change', () => {
  sidebar.$store._vm.$emit('updateOverlays', { delay: false });
});

sidebar.$on('device', () => {
  sidebar.$store._vm.$emit('updateOverlays');
});

let hop = new ColibriApp({
  store,
  sections,
  sidebar,
});

window.hop = hop;

registerVueProperty('app', {
  get() {
    return hop;
  },
});

registerVueProperty('mainStore', {
  get() {
    return store;
  },
});
registerVueProperty('eventBus', {
  get() {
    return store._vm;
  },
});

registerVueProperty('flags', {
  get() {
    return process.env;
  },
});

registerVueProperty('iframe', {
  get() {
    return window.hop.iframeHop;
  },
});

registerVueProperty('styleManager', {
  get() {
    return Vue.$iframe.previewUi.$styleManager;
  },
});
