<template>
  <div>
    <slider-with-unit
      :unit-options="STYLE_CONFIG.width.UNITS"
      :slider-limit-by-unit="STYLE_CONFIG.width.UNITS_SETTINGS"
      :units-defaults="STYLE_CONFIG.width.UNITS_DEFAULTS"
      :value="getStyle('width', {}, {styledComponent: 'offscreen'})"
      label="Offscreen panel width"
      @change="setStyleFromChild('width', $event, {styledComponent: 'offscreen'})"/>
    <h-color-picker
      :value="getStyle('background.color', '', {styledComponent: 'offscreenOverlay'})"
      label="Overlay color"
      @change="setStyleFromChild('background.color', $event, {styledComponent: 'offscreenOverlay'})"/>
    <color-gradient
      :value="getStyle('background', {}, {styledComponent: 'offscreen'})"
      label="Panel background"
      @change="setStyleFromChild('background', $event, {styledComponent: 'offscreen'})"/>
    <sidebar-layout-control>
      <h-button
        slot="control"
        class="full-width-button"
        @click="toggleOffscreenPanel">{{ offscreenPanelToggleLabel }}</h-button>
    </sidebar-layout-control>
  </div>
</template>

<script>
import BasePanelCustomModel from '@/page-components/common/BasePanelCustomModel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import { PROPERTIES } from '@/page-components/menu/children/mobile-menu/index';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import HColorPicker from '@/components/controls/ColorPicker';
import HButton from '@/components/controls/Button';
import _ from '@/common/utils/lodash';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';

export default {
  name: 'Content',
  components: {
    HButton,
    HColorPicker,
    SliderWithUnit,
    SelectControlOld,
    SidebarLayoutControl,
    ColorGradient,
  },
  extends: BasePanelCustomModel,
  data() {
    return {
      PROPS_CONFIG: PROPERTIES.PROPS,
      STYLE_CONFIG: PROPERTIES.STYLE,
      openedOffscreenPanel: false,
      offscreenPanelToggleLabel: '',
    };
  },
  computed: {
    showPanelInCustomizer() {
      return this.getSessionProp('showPanelInCustomizer', false);
    },

    ancestor() {
      return '';
    },
  },
  watch: {
    showPanelInCustomizer: {
      immediate: true,
      handler(value) {
        if (value) {
          this.offscreenPanelToggleLabel = 'Close offscreen panel';
          return;
        }

        this.offscreenPanelToggleLabel = 'Open offscreen panel';
      },
    },
  },
  methods: {
    toggleOffscreenPanel() {
      let show = this.showPanelInCustomizer;
      this.setSessionProp('showPanelInCustomizer', !show);
    },
  },
};
</script>
