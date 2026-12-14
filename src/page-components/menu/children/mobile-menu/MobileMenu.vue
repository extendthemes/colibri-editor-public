<template>
  <h-component 
    :root="true" 
    class="h-mobile-menu h-global-transition-disable">
    <a 
      ref="offcanvasComponent" 
      :data-click-outside="`${isPreview}`" 
      :data-target="offCanvasData.target"
      :data-target-id="offCanvasData.targetId" 
      :data-offcanvas-overlay-id="offcanvasOverlayId" 
      href="#"
      class="h-hamburger-button" 
      data-colibri-component="offcanvas" 
      data-direction="right" 
      data-push="false"
      title="Menu" 
      @click="toggleOffcanvas">
      <icon-container 
        class="h-hamburger-icon" 
        name="font-awesome/bars" />
    </a>
    <h-component 
      ref="offcanvasPanel" 
      :root="false" 
      :id="offCanvasData.targetId" 
      :class="offCanvasClasses"
      name="offscreen">
      <slot />
    </h-component>
    <h-component 
      ref="offscreenOverlay" 
      :id="offcanvasOverlayId" 
      :class="offCanvasOverlayClasses" 
      :root="false"
      name="offscreenOverlay" 
      class="offscreen-overlay" 
      @click="closeOffcanvasPanel" />
  </h-component>
</template>

<script>
import HopShortcode from '@/page-components/common/shortcode/Shortcode';
import { nodeStructure } from './data/defaults';
import ComponentContainerBase from '@/page-components/base/ComponentContainerBase';
import HComponent from '@/page-components/base/Component';
import IconContainer from '@/page-components/common/icon/IconContainer';
import _ from '@/common/utils/lodash';
import { ColibriClasses } from '@/common/utils/config';

let styledComponents = [
  { name: 'hamburgerContainer', value: '', default: true },
  {
    name: 'hamburgerButton',
    value: 'hamburgerButton',
    selector: ' .h-hamburger-icon',
  },
  { name: 'offscreen', value: 'offscreen' },
  { name: 'offscreenOverlay', value: 'offscreenOverlay' },
];
let settings = {
  nodeStructure,
  styledComponents,
};

export default {
  name: 'MobileMenu',
  components: {
    IconContainer,
    HopShortcode,
    HComponent,
  },
  extends: ComponentContainerBase,
  data() {
    return {
      navigationSlot: null,
      navigationId: null,
    };
  },
  computed: {
    classes() {
      let classes = [];

      return classes;
    },
    isVisibleCopy() {
      if (!this.navigationSlot) {
        return true;
      }
      let ancestor = _.get(
        this.$store.getters['ui/selectedAncestors'],
        this.navigationId,
        '',
      );
      return (this.navigationSlot === 'sticky') === (ancestor === 'sticky');
    },
    showPanel() {
      return (
        this.getSessionProp('showPanelInCustomizer', false) &&
        this.isVisibleCopy
      );
    },
    offCanvasClasses() {
      let classes = ['h-offcanvas-panel', 'offcanvas', 'offcanvas-right'];
      if (!this.isPreview) {
        if (!this.showPanel) {
          classes = classes.concat(['hide', 'force-hide']);
        } else {
          classes.push(ColibriClasses.UI_FLOATING_PANEL);
          classes.push('open');
        }
      } else {
        classes = classes.concat(['hide', 'force-hide']);
      }

      return classes;
    },
    offCanvasData() {
      let targetId = `offcanvas-wrapper-${this.modelId}`;
      let target = `#${targetId}`;
      return {
        targetId,
        target,
      };
    },
    offcanvasOverlayId() {
      return `offcanvas-overlay-${this.model.id}`;
    },
    offCanvasOverlayClasses() {
      let classes = [];
      if (this.showPanel && !this.isPreview) {
        classes.push('h-offcanvas-opened');
      }
      return classes;
    },
    isOpened() {
      return this.getSessionProp('showPanelInCustomizer', false);
    },
  },
  watch: {
    isOpened(value, oldValue) {
      if (value) {
        document.body.classList.add('h-ui-panel-opened');
      } else {
        document.body.classList.remove('h-ui-panel-opened');
      }
    },
  },
  mounted() {
    let row =
      this.$el.closest &&
      this.$el.closest('[data-nav-sticky], [data-nav-normal]');
    if (row) {
      let navigation = row.closest('[v-previewid].h-navigation');
      this.navigationSlot = row.hasAttribute('data-nav-sticky')
        ? 'sticky'
        : 'normal';
      this.navigationId = navigation && navigation.getAttribute('v-previewid');
    }
    this.closeOffcanvasPanel();
  },
  beforeDestroy() {
    if (this.isPreview) {
      return;
    }

    window.jQuery(this.$refs.offcanvasComponent)['colibri.offcanvas']('stop');
  },
  methods: {
    toggleOffcanvas() {
      let currentSessionProp = this.getSessionProp(
        'showPanelInCustomizer',
        false,
      );
      this.setSessionProp('showPanelInCustomizer', !currentSessionProp);
    },
    closeOffcanvasPanel() {
      this.removeOverlayClass();
      this.setSessionProp('showPanelInCustomizer', false);
    },
    removeOverlayClass() {
      _.each(document.querySelectorAll('.h-offcanvas-opened'), el => {
        el.classList.remove('h-offcanvas-opened');
      });
    },
  },
  ui: {
    menuComponent: false,
  },
  settings,
};
</script>
