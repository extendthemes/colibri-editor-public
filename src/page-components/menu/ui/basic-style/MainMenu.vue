<template>
  <sidebar-layout-block>
    <template v-if="!elementIsHidden('divider')">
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
      v-if="!elementIsHidden('spacingBetween')"
      :show-slider="showSlider && !elementIsHidden('spacingBetween')"
      :value="getStyle('margin.left', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.item.horizontalMargin.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.item.horizontalMargin.unitsSettings"
      label="Spacing between buttons"
      @change="setHorizontalMargin"/>
    <slider-with-unit
      v-if="!elementIsHidden('horizontalPadding')"
      :show-slider="showSlider && !elementIsHidden('horizontalPadding')"
      :value="getStyle('padding.left', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.item.horizontalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.item.horizontalPadding.unitsSettings"
      label="Button horizontal padding"
      @change="setHorizontalPadding"/>
    <slider-with-unit

      :show-slider="showSlider"
      :value="getStyle('padding.top', {}, normalStateOnlyOption)"
      :unit-options="STYLE_CONFIG.descendants.item.verticalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.item.verticalPadding.unitsSettings"
      :layout-config="{last:{ controlSpacing: 'none'},useSeparator: true}"
      label="Button vertical padding"
      @change="setVerticalPadding"/>


    <slider-with-unit
      :value="getStyle('padding.left', {}, iconOption)"
      :unit-options="STYLE_CONFIG.descendants.mainMenuIcon.horizontalPadding.units"
      :slider-limit-by-unit="STYLE_CONFIG.descendants.mainMenuIcon.horizontalPadding.unitsSettings"
      label="Dropdown icon spacing"
      @change="setIconSpacing"/>

    <available-in-pro msgid="pro.infobox.menu" usource="menu/style/typo"/>
  </sidebar-layout-block>
</template>

<script>
  import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
  import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
  import HColorPicker from '@/components/controls/ColorPicker';
  import SliderWithUnit from '@/components/controls/SliderWithUnit';
  import {STATES, PROPERTIES} from '@/page-components/menu/index';
  import {getCombinedPaths} from '@/common/mixins/communications/communication-helpers';
  import _ from '@/common/utils/lodash';
  import SidebarLayoutBlock from '@/components/layout/SidebarLayoutBlock';
  import AvailableInPro from '@/components/controls/free/AvailableInPro';


  export default {
    name: 'MainMenu',
    components: {
      AvailableInPro,
      SidebarLayoutBlock,
      SidebarLayoutControl,
      HColorPicker,
      SliderWithUnit,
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
        iconOption: {
          styledComponent: 'mainMenuIcon',
          state: STATES.NORMAL,
        },
        normalStateOnlyOption: {
          styledComponent: 'item',
          state: STATES.NORMAL,
        },
        localState: '',
      };
    },
    computed: {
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
      setHorizontalMargin($event) {
        let margin = this.getStyle('margin', {}, this.normalStateOnlyOption);
        let path = $event.path;
        let value = $event.value;

        _.set(margin, getCombinedPaths('left', path), value);
        _.set(margin, getCombinedPaths('right', path), value);

        this.setStyle('margin', margin, this.normalStateOnlyOption);
      },
      setIconSpacing($event) {
        let padding = this.getStyle('padding', {}, this.iconOption);
        let path = $event.path;
        let value = $event.value;

        _.set(padding, getCombinedPaths('left', path), value);
        _.set(padding, getCombinedPaths('right', path), value);

        this.setStyle('padding', padding, this.iconOption);
      },
      elementIsHidden(path) {
        return _.get(this.hideElements, path, false);
      },
    },
  };
</script>
