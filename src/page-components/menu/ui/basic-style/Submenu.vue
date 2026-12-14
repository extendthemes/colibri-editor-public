<template>
  <sidebar-layout-block>
    <sidebar-layout-control>
      <label slot="label">Submenu button</label>
      <select-control
        slot="control"
        :value="state"
        :items ="SUB_MENU_STATES_OPTIONS"
        @change="state = $event"/>
    </sidebar-layout-control>
    <h-color-picker
      :value="getStyle('background.color', '', baseOption)"
      label="Background color"
      @change="setStyleFromChild('background.color', $event, baseOption)"/>
    <h-color-picker
      :value="getStyle('typography.color', '', baseOptionTypography)"
      label="Text color"
      @change="setStyleFromChild('typography.color', $event, baseOptionTypography)"/>

    <typography-button-only
      slot="control"
      :layout-config="{useSeparator: true}"
      :value="getStyle('typography', {}, baseOptionTypography)"
      @change="setStyleFromChild('typography', $event, baseOptionTypography)"/>

    <slider-with-unit
      :value="getStyle('padding.left', {}, dropdownIconOption)"
      :unit-options="STYLE_CONFIG.descendants.subMenuIcon.horizontalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.subMenuIcon.horizontalPadding.unitsSettings"
      label="Dropdown icon spacing"
      @change="setDropdownIconSpacing"/>

    <h-color-picker
      :value="getStyle('typography.color', '', { styledComponent: 'subMenuIcon', state: state })"
      label="Dropdown icon color"
      @change="setStyleFromChild('typography.color', $event, { styledComponent: 'subMenuIcon', state: state })"/>

    <slider-with-unit
      :show-slider="showSlider"
      :value="getStyle('padding.left', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.item.horizontalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants['submenu-item'].horizontalPadding.unitsSettings"
      label="Button horizontal padding"
      @change="setHorizontalPadding"/>
    <slider-with-unit
      :show-slider="showSlider"
      :value="getStyle('padding.top', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.item.verticalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants['submenu-item'].verticalPadding.unitsSettings"
      label="Button vertical padding"
      @change="setVerticalPadding"/>
    <sidebar-layout-control label-spacing="extraLarge">
      <label slot="label">Divider</label>
      <select-control-old
        slot="labelRight"
        :value="getStyle('border.bottom.style', '', normalStateOnlyOption)"
        :items="STYLE_CONFIG.descendants['submenu-item'].border.type.OPTIONS"
        @change="setStyle('border.bottom.style', $event, normalStateOnlyOption)"/>
    </sidebar-layout-control>


    <template v-if="dividerIsSelected">
      <h-color-picker
        :value="getStyle('border.bottom.color', '', normalStateOnlyOption)"
        label="Divider color"
        @change="setStyleFromChild('border.bottom.color', $event, normalStateOnlyOption)"/>
      <slider-with-unit
        :value="getStyle('border.bottom.width', {}, normalStateOnlyOption)"
        :unit-options="STYLE_CONFIG.descendants['submenu-item'].border.width.units"
        :slider-limit-by-unit="STYLE_CONFIG.descendants['submenu-item'].border.width.unitsSettings"
        label="Divider thickness"
        @change="setStyle('border.bottom.width', $event, normalStateOnlyOption)"/>
    </template>
    <slider-with-unit
      v-if="!elementIsHidden('distance')"
      :value="distanceValue"
      :unit-options="STYLE_CONFIG.descendants.firstSubmenuBefore.height.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.firstSubmenuBefore.height.unitsSettings"
      label="Distance"
      @change="handleChangeDistance"/>
    <box-shadow
      :value="getStyle('boxShadow', {}, submenuOption)"
      :layout-config="{last: {labelSpacing: 'none'}}"
      @change="setStyleFromChild('boxShadow', $event, submenuOption)"/>
  </sidebar-layout-block>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import { STATES, PROPERTIES } from '@/page-components/menu/index';
import _ from '@/common/utils/lodash';
import ResetButton from '@/components/controls/ResetButton';
import SelectControlOld from '@/components/controls/SelectOld';
import TypographyButtonOnly from '@/components/sidebar/panels/style/TypographyPopup';
import { getCombinedPaths } from '@/common/mixins/communications/communication-helpers';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import SidebarLayoutBlock from '@/components/layout/SidebarLayoutBlock';

const SUB_MENU_STATES_OPTIONS = [
  { label: 'Normal', value: STATES.NORMAL },
  { label: 'Hover', value: STATES.HOVER },
  { label: 'Active', value: STATES.ACTIVE },
];

export default {
  name: 'Submenu',
  components: {
    SidebarLayoutBlock,
    BoxShadow,
    SidebarLayoutControl,
    HColorPicker,
    SliderWithUnit,
    SelectControlOld,
    ResetButton,
    TypographyButtonOnly,
  },
  extends: BasicStyleBasePanel,
  props: {
    showSlider: {
      type: Boolean,
      default: false,
    },
    hideElements: {
      type: Object,
      default() {
        return {};
      },
    },
  },
  data() {
    return {
      PROPS_CONFIG: PROPERTIES.PROPS,
      STYLE_CONFIG: PROPERTIES.STYLE,
      SUB_MENU_STATES_OPTIONS,
      normalStateOnlyOption: {
        styledComponent: 'submenu-item',
        state: STATES.NORMAL,
      },
      submenuOption: {
        styledComponent: 'submenu',
        state: STATES.NORMAL,
      },
      dropdownIconOption: {
        styledComponent: 'subMenuIcon',
        state: STATES.NORMAL,
      },
      localState: '',
    };
  },
  computed: {
    baseOption() {
      return {
        styledComponent: 'submenu-item',
        state: this.state,
      };
    },
    baseOptionTypography() {
      return {
        styledComponent: 'submenu-item-link',
        state: this.state,
      };
    },
    componentName() {
      return this.model.name;
    },
    dividerIsSelected() {
      let borderStyle = this.getStyle(
        'border.bottom.style',
        '',
        this.normalStateOnlyOption,
      );
      const BORDER_VALUES = this.STYLE_CONFIG.descendants['submenu-item'].border
        .type.VALUES;
      if (borderStyle === BORDER_VALUES.NONE) {
        return false;
      }

      return true;
    },
    distanceValue() {
      switch (this.componentName) {
        case 'hop-horizontal-menu':
          return this.getStyle(
            'height',
            {},
            { styledComponent: 'firstSubmenuBefore', state: '' },
          );

        case 'hop-vertical-menu':
          return this.getStyle(
            'width',
            {},
            { styledComponent: 'firstSubmenuBefore', state: '' },
          );
      }
    },
  },
  methods: {
    setHorizontalPadding($event) {
      let padding = this.getStyle('padding', {}, this.normalStateOnlyOption);
      let path = $event.path;
      let value = $event.value;

      _.set(padding, getCombinedPaths('left', path), value);
      _.set(padding, getCombinedPaths('right', path), value);

      this.setStyle('padding', padding, this.normalStateOnlyOption);
    },
    setVerticalPadding($event) {
      let padding = this.getStyle('padding', {}, this.normalStateOnlyOption);
      let path = $event.path;
      let value = $event.value;

      _.set(padding, getCombinedPaths('top', path), value);
      _.set(padding, getCombinedPaths('bottom', path), value);

      this.setStyle('padding', padding, this.normalStateOnlyOption);
    },
    handleChangeDistance($event) {
      let submenuBeforeOptions = {
        styledComponent: 'firstSubmenuBefore',
        state: '',
      };
      let submenuOptions = { styledComponent: 'firstSubmenu', state: '' };

      switch (this.componentName) {
        case 'hop-horizontal-menu':
          this.setStyle('height', $event, submenuBeforeOptions);
          this.setStyle('margin.top', $event, submenuOptions);
          break;
        case 'hop-vertical-menu':
          this.setStyle('margin.left', $event, submenuOptions);
          this.setStyle('width', $event, submenuBeforeOptions);
          break;
      }
    },
    setDropdownIconSpacing($event) {
      let padding = this.getStyle('padding', {}, this.dropdownIconOption);
      let path = $event.path;
      let value = $event.value;

      _.set(padding, getCombinedPaths('left', path), value);
      _.set(padding, getCombinedPaths('right', path), value);

      this.setStyle('padding', padding, this.dropdownIconOption);
    },
    elementIsHidden(path) {
      return _.get(this.hideElements, path, false);
    },
  },
};
</script>
