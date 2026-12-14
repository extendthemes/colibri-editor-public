<template>
  <sidebar-layout-block>
    <sidebar-layout-control>
      <label slot="label">Mobile menu icon</label>
      <select-control
        slot="control"
        :value="state"
        :items ="MOBILE_MENU_STATES_OPTIONS"
        @change="state = $event"/>
    </sidebar-layout-control>

    <h-color-picker
      :value="getStyle('fill', '', baseOption)"
      label="Icon color"
      @change="setStyleFromChild('fill', $event, baseOption)"/>
    <color-gradient
      :value="getStyle('background', {},baseOption)"
      :layout-config="{useSeparator: true}"
      label="Background"
      @change="setStyleFromChild('background', $event, baseOption)"/>

    <slider-with-unit
      :value="getStyle('size', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.hamburgerButton.size.UNITS"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.hamburgerButton.size.UNITS_SETTINGS"
      label="Icon size"
      @change="setStyleFromChild('size', $event, normalStateOnlyOption)"/>
    <slider-with-unit
      :value="getStyle('padding.top', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.hamburgerButton.padding.UNITS"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.hamburgerButton.padding.UNITS_SETTINGS"
      label="Padding"
      @change="setPadding"/>
    <h-color-picker
      :value="getStyle('border.top.color', '', normalStateOnlyOption)"
      label="Border color"
      @change="setBorderColor"/>
    <slider-with-unit
      :value="getStyle('border.top.width', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.hamburgerButton.borderWidth.UNITS"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.hamburgerButton.borderWidth.UNITS_SETTINGS"
      label="Border width"
      @change="setBorderWidth"/>
    <slider-with-unit
      :value="getStyle('border.top.radius.left', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.hamburgerButton.borderRadius.UNITS"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.hamburgerButton.borderRadius.UNITS_SETTINGS"
      :layout-config="{last:{ controlSpacing: 'none'}}"
      label="Border radius"
      @change="setBorderRadius"/>
  </sidebar-layout-block>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import { STATES } from '@/page-components/menu/index';
import { PROPERTIES } from '@/page-components/menu/children/mobile-menu/index';
import _ from '@/common/utils/lodash';
import ResetButton from '@/components/controls/ResetButton';
import SelectControlOld from '@/components/controls/SelectOld';
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import SidebarLayoutBlock from '@/components/layout/SidebarLayoutBlock';

const MOBILE_MENU_STATES_OPTIONS = [
  { label: 'Normal', value: STATES.NORMAL },
  { label: 'Hover', value: STATES.HOVER },
];

export default {
  name: 'HamburgerButton',
  components: {
    SidebarLayoutBlock,
    BoxShadow,
    SidebarLayoutControl,
    HColorPicker,
    SliderWithUnit,
    ColorGradient,
    SelectControlOld,
    ResetButton,
  },
  extends: BasicStyleBasePanel,
  data() {
    return {
      PROPS_CONFIG: PROPERTIES.PROPS,
      STYLE_CONFIG: PROPERTIES.STYLE,
      MOBILE_MENU_STATES_OPTIONS,
      localState: '',
    };
  },
  computed: {
    baseOption() {
      return {
        styledComponent: 'hamburgerButton',
        nodeId: this.mobileMenuId,
        state: this.state,
      };
    },
    normalStateOnlyOption() {
      return {
        styledComponent: 'hamburgerButton',
        state: STATES.NORMAL,
        nodeId: this.mobileMenuId,
      };
    },
    mobileMenuId() {
      let menuChildren = _.get(this.model, 'children');
      if (!menuChildren) {
        return null;
      }
      return _.get(menuChildren, '[0].id');
    },
  },
  methods: {
    setBorderRadius($event) {
      let value = $event.value;
      let path = $event.path;
      let borderValue = this.getStyle('border', {}, this.normalStateOnlyOption);
      _.set(borderValue, getCombinedPaths('top.radius.left', path), value);
      _.set(borderValue, getCombinedPaths('top.radius.right', path), value);
      _.set(borderValue, getCombinedPaths('bottom.radius.left', path), value);
      _.set(borderValue, getCombinedPaths('bottom.radius.right', path), value);

      this.setStyle('border', borderValue, this.normalStateOnlyOption);
    },
    setBorderWidth($event) {
      let value = $event.value;
      let path = $event.path;
      let borderValue = this.getStyle('border', {}, this.normalStateOnlyOption);
      _.set(borderValue, getCombinedPaths('top.width', path), value);
      _.set(borderValue, getCombinedPaths('left.width', path), value);
      _.set(borderValue, getCombinedPaths('right.width', path), value);
      _.set(borderValue, getCombinedPaths('bottom.width', path), value);

      this.setStyle('border', borderValue, this.normalStateOnlyOption);
    },
    setPadding($event) {
      let value = $event.value;
      let path = $event.path;
      let borderValue = this.getStyle(
        'padding',
        {},
        this.normalStateOnlyOption,
      );
      _.set(borderValue, getCombinedPaths('top', path), value);
      _.set(borderValue, getCombinedPaths('left', path), value);
      _.set(borderValue, getCombinedPaths('right', path), value);
      _.set(borderValue, getCombinedPaths('bottom', path), value);

      this.setStyle('padding', borderValue, this.normalStateOnlyOption);
    },
    setBorderColor($event) {
      this.setStyleFromChild(
        'border.top.color',
        $event,
        this.normalStateOnlyOption,
      );
      this.setStyleFromChild(
        'border.bottom.color',
        $event,
        this.normalStateOnlyOption,
      );
      this.setStyleFromChild(
        'border.left.color',
        $event,
        this.normalStateOnlyOption,
      );
      this.setStyleFromChild(
        'border.right.color',
        $event,
        this.normalStateOnlyOption,
      );
    },
  },
};
</script>
