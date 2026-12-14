<template>
  <h-component
    :class="containerClasses"
    :data-colibri-component="dataColibriComponent"
    role="navigation"
    h-use-smooth-scroll-all="true">
    <hop-shortcode
      ref="menu"
      :cache="false"
      :shortcode="mainMenuShortcode"
      :class="shortcodeClasses"
      @change="handleShortcodeLoaded"/>
    <slot/>
  </h-component>
</template>

<script>
import _ from '@/common/utils/lodash';
import ComponentBase from '../base/ComponentBase';
import HComponent from '../base/Component';
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import MENU_CONFIG from './index';
import { statesById } from '@/common/node-structure/states';
import VuejQueryBinds from '@/common/mixins/vue-jquery-binds';

const SCRIPT_NAMES = {
  DROPDOWN: 'dropdown-menu',
  ACCORDION: 'accordion-menu',
};

export default {
  name: 'Menu',
  components: {
    HopShortcode,
    HComponent,
  },
  extends: ComponentBase,
  mixins: [VuejQueryBinds],
  data() {
    return {
      SCRIPT_NAMES,
      PROPS_CONFIG: MENU_CONFIG.PROPERTIES.PROPS,
      jQueryEvents: [
        {
          event: 'colibri.offcanvas.open',
          selector: '.h-hamburger-button',
          handle: 'selectOffcanvasMenu',
        },
      ],
    };
  },

  computed: {
    menuType() {
      let menuType = _.get(this.$options, 'menuType', 'horizontal');
      return menuType;
    },
    layout() {
      return this.menuType;
    },
    dataColibriComponent() {
      const LAYOUT_VALUES = this.PROPS_CONFIG.layout.VALUES;
      switch (this.layout) {
        case LAYOUT_VALUES.HORIZONTAL:
        case LAYOUT_VALUES.VERTICAL:
          return SCRIPT_NAMES.DROPDOWN;
        case LAYOUT_VALUES.ACCORDION:
          return SCRIPT_NAMES.ACCORDION;
      }
    },
    mainMenuShortcode() {
      let dummyData = {
        dummy1: this.currentMenuLastModified,
        state: this.menuState,
      };
      let classes = this.shortcodeMenuClasses;
      let showShoppingCart = this.getLocalProp('showShoppingCart') ? '1' : '0';
      const depth = this.getLocalProp('hideSubmenu') ? '1' : '0';
      return {
        dummyData,
        tag: 'colibri_print_menu',
        attrs: {
          named: {
            id: this.wordpressThemeLocationId,
            classes,
            show_shopping_cart: showShoppingCart,
            depth,
          },
        },
      };
    },
    componentExport() {
      return {
        type: this.scriptDropdownMenuType,
      };
    },
    containerClasses() {
      let classes = [
        'h-menu',
        'h-global-transition-all',
        'h-ignore-global-body-typography',
      ];

      let isOffscreenMenu = this.isOffscreenMenu;
      if (isOffscreenMenu) {
        classes.push('h-mobile-menu');
      }

      classes = classes.concat(
        this.offscreenVisibiltyClasses,
        this.layoutClasses,
      );

      return classes;
    },

    scriptDropdownMenuType() {
      let horizontalType = 'horizontal';
      let verticalType = 'vertical';
      const LAYOUT_VALUES = this.PROPS_CONFIG.layout.VALUES;
      switch (this.layout) {
        case LAYOUT_VALUES.HORIZONTAL:
          return horizontalType;
        case LAYOUT_VALUES.VERTICAL:
          return verticalType;
      }
    },

    layoutClasses() {
      const LAYOUT_VALUES = this.PROPS_CONFIG.layout.VALUES;
      switch (this.layout) {
        case LAYOUT_VALUES.HORIZONTAL:
          return ['h-menu-horizontal', 'h-dropdown-menu'];
        case LAYOUT_VALUES.VERTICAL:
          return ['h-menu-vertical', 'h-dropdown-menu'];
        case LAYOUT_VALUES.ACCORDION:
          return ['h-menu-accordion'];
      }
    },

    wordpressThemeLocationId() {
      let isOffscreenMenu = this.isOffscreenMenu;
      if (!isOffscreenMenu) {
        return this.getLocalProp('wordpressThemeLocation.id');
      } else {
        return this.getLocalProp('wordpressThemeLocation.id', null, {
          nodeId: this.offscreenMainMenuId,
        });
      }
    },

    offscreenVisibiltyClasses() {
      let classes = [];
      if (this.isOffscreenMenu) {
        return classes;
      }
      let offscreenVisibilityClass = this.getProp('showOffscreenMenuOn');

      classes.push(offscreenVisibilityClass);

      return classes;
    },
    isOffscreenMenu() {
      return this.getLocalProp('_isOffcanvasMenu');
    },

    offscreenMainMenuId() {
      return _.get(this.$parent.$parent.$parent, 'modelId', -1);
    },
    shortcodeMenuClasses() {
      let hoverEffectTypeClasses = this.getProp('hoverEffect.type');
      let activeGroup = this.getProp('hoverEffect.activeGroup');
      let groupData = this.getProp('hoverEffect.group');
      let hoverEffectTransitionClasses = _.get(
        groupData,
        `${activeGroup}.transition`,
      );
      let classes = [hoverEffectTypeClasses, hoverEffectTransitionClasses];

      if (this.menuState === 'menuButtonHover') {
        classes.push('hover');
      }

      return classes.join(' ');
    },

    currentMenuLastModified() {
      let currentMenuId = this.wordpressMenu;
      let wordpressMenus = this.$store.getters['ui/wordpressMenus'];
      let currentWordpressMenu = wordpressMenus.find(menu => {
        return menu.id === currentMenuId;
      });
      return _.get(currentWordpressMenu, 'lastModified');
    },
    shortcodeClasses() {
      if (this.isOffscreenMenu) {
        return 'h-mobile-menu';
      } else {
        return 'h-main-menu';
      }
    },
    menuState() {
      let states = this.$store.getters['ui/selectedStates'];
      let state = _.get(states, this.model.id, '');
      return state;
    },
    wordpressMenu() {
      let themeLocationsMenusById = this.$store.getters[
        'ui/themeLocationsMenusById'
      ];
      return _.get(themeLocationsMenusById, this.wordpressThemeLocationId);
    },
  },
  watch: {
    layout(newLayout, oldLayout) {
      this.startMenuScript(newLayout);
    },
    menuState(newState, oldState) {
      if (newState !== oldState && newState === 'hover') {
        this.addHoverStateClass();
      }
      if (newState !== oldState && oldState === 'hover') {
        this.removeHoverStateClass();
      }
    },
  },

  created() {
    var self = this;
    this.wpBind = location => {
      if (
        self.wordpressThemeLocationId === location &&
        self.$refs &&
        self.$refs.menu
      ) {
        self.$refs.menu.debouncedRerender();
      }
    };
  },

  mounted() {
    if (!this.isPreview) {
      let self = this;
      parent.wp.customize.bind('colibri-refresh-nav-menu', self.wpBind);
    }
  },

  destroyed() {
    if (!this.isPreview) {
      parent.wp.customize.unbind('colibri-refresh-nav-menu', self.wpBind);
    }
  },

  methods: {
    startMenuScript(layout) {
      const LAYOUT_VALUES = this.PROPS_CONFIG.layout.VALUES;
      switch (layout) {
        case LAYOUT_VALUES.ACCORDION:
          this.cleanUpScripts();
          this.startAccordionMenuScript();
          break;
        case LAYOUT_VALUES.VERTICAL:
        case LAYOUT_VALUES.HORIZONTAL:
          this.cleanUpScripts();
          this.startDropdownScript();
          break;
      }
    },
    cleanUpScripts() {
      this.stopAccordionMenuScript();
      this.stopDropdownScript();
    },
    startAccordionMenuScript() {
      if (!this.isPreview) {
        this.updateAccordionOpts();
        window.jQuery(this.$el)['colibri.accordion-menu']('start');
      }
    },
    stopAccordionMenuScript() {
      if (!this.isPreview) {
        window.jQuery(this.$el)['colibri.accordion-menu']('stop');
      }
    },
    startDropdownScript() {
      if (!this.isPreview) {
        this.updateDropdownOpts();
        window.jQuery(this.$el)['colibri.dropdown-menu']('start');
      }
    },
    stopDropdownScript() {
      if (!this.isPreview) {
        window.jQuery(this.$el)['colibri.dropdown-menu']('stop');
      }
    },
    updateDropdownOpts() {
      if (!this.isPreview) {
        window.jQuery(this.$el)['colibri.dropdown-menu']('updateOpts');
      }
    },
    updateAccordionOpts() {
      if (!this.isPreview) {
        window.jQuery(this.$el)['colibri.accordion-menu']('updateOpts');
      }
    },
    handleShortcodeLoaded() {
      this.$nextTick(() => {
        this.startMenuScript(this.layout);
        this.updateHoverStateClass();
      });
    },
    addHoverStateClass() {
      let menu = this.$refs.menu.$el;
      let liSelector = 'li:first-child';
      let linkSelector = `${liSelector} > a`;
      let activeMenuClasses = ['current-menu-item', 'current_page_item'];

      let firstMenuLi = menu.querySelectorAll(liSelector);
      let firstMenuLink = menu.querySelectorAll(linkSelector);
      if (!firstMenuLi && !firstMenuLink) {
        return;
      }
      let hoverClass = statesById['hover'].previewClass;

      const hoverLogic = (element, hoverClass) => {
        element.classList.add(hoverClass);
        activeMenuClasses.forEach(activeMenuClass => {
          element.classList.remove(activeMenuClass);
        });
      };

      firstMenuLi.forEach(item => hoverLogic(item, 'hover'));
      firstMenuLink.forEach(item => hoverLogic(item, hoverClass));
    },
    removeHoverStateClass() {
      let menu = this.$refs.menu.$el;
      let liSelector = 'li:first-child';
      let linkSelector = `${liSelector} > a`;
      let activeMenuClass = 'current_page_item';
      let firstMenuLi = menu.querySelectorAll(liSelector);
      let firstMenuLink = menu.querySelectorAll(linkSelector);
      if (!firstMenuLi && !firstMenuLink) {
        return;
      }
      let hoverClass = statesById['hover'].previewClass;

      const addActiveState = li => {
        let parent = li.parentNode;
        let elements = parent.children;
        let activeElementExist = false;
        for (let index = 0; index < elements.length; index++) {
          if (index === 0) {
            continue;
          }
          if (elements[index].classList.contains(activeMenuClass)) {
            activeElementExist = true;
          }
        }
        if (!activeElementExist) {
          li.classList.add(activeMenuClass);
        }
      };

      firstMenuLi.forEach(element => {
        element.classList.remove('hover');
        addActiveState(element);
      });
      firstMenuLink.forEach(element => {
        element.classList.remove(hoverClass);
      });
    },
    updateHoverStateClass() {
      if (this.isPreview) {
        return;
      }

      if (this.menuState === 'hover') {
        this.addHoverStateClass();
      } else {
        this.removeHoverStateClass();
      }
    },

    selectOffcanvasMenu(event) {
      let accordionMenu = _.filter(
        _.get(this.model, 'children[0].children[0].children', []),
        function(item) {
          return item.name.indexOf('menu') !== -1;
        },
      ).reduce((a, b) => {
        return a || b;
      }, false);

      if (accordionMenu) {
        this.$nextTick(() => {
          this.$store.dispatch('page/SET_SELECTED_NODE', accordionMenu.id);
        });
      }
    },
  },
};
</script>
