<template>
  <sidebar-layout-block>
    <sidebar-layout-control :use-separator="true">
      <label slot="label">Button highlight type</label>
      <select-control-old
        slot="control"
        :value="getProp('hoverEffect.type')"
        :items="PROPS_CONFIG.hoverEffect.type.OPTIONS"
        @change="handleChangeHoverEffectType"/>
    </sidebar-layout-control>


    <template v-if="showHoverEffectBorderGroup">

      <sidebar-layout-control>
        <label slot="label">Button hover effect</label>
        <select-control-old
          slot="control"
          :value="getProp('hoverEffect.group.border.transition')"
          :items="PROPS_CONFIG.hoverEffect.group.border.transition.OPTIONS"
          @change="setProp('hoverEffect.group.border.transition', $event)"/>
      </sidebar-layout-control>

      <h-color-picker
        :value="getStyle('background.color', '', borderNormalStateOnlyOption)"
        label="Line color"
        @change="setStyleFromChild('background.color', $event, borderNormalStateOnlyOption)"/>

      <slider-with-unit
        :show-slider="showHoverEffectBorderSlider"
        :value="getStyle('height', '',borderNormalStateOnlyOption)"
        :unit-options="STYLE_CONFIG.descendants.hoverEffectBorder.height.units"
        :slider-limit-by-unit="STYLE_CONFIG.descendants.hoverEffectBorder.height.unitsSettings"
        label="Line thickness"
        @change="setStyle('height', $event, borderNormalStateOnlyOption)"/>

    </template>


    <available-in-pro usource="menu/style"/>
  </sidebar-layout-block>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import { STATES, PROPERTIES } from '@/page-components/menu/index';
import _ from '@/common/utils/lodash';
import SelectControlOld from '@/components/controls/SelectOld';
import SidebarLayoutBlock from '@/components/layout/SidebarLayoutBlock';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'HoverEffect',
  components: {
    AvailableInPro,
    SidebarLayoutBlock,
    SidebarLayoutControl,
    HColorPicker,
    SliderWithUnit,
    SelectControlOld,
  },
  extends: BasicStyleBasePanel,
  props: {
    showSlider: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      PROPS_CONFIG: PROPERTIES.PROPS,
      STYLE_CONFIG: PROPERTIES.STYLE,
      borderNormalStateOnlyOption: {
        styledComponent: 'hover-effect-border',
        state: STATES.NORMAL,
      },
    };
  },
  computed: {
    showHoverEffectBorderSlider() {
      return this.showSlider && this.showHoverEffectBorderGroup;
    },
    showHoverEffectBorderGroup() {
      let hoverEffect = this.PROPS_CONFIG.hoverEffect;
      const HOVER_EFFECT_ACTIVE_GROUP_VALUES = hoverEffect.activeGroup.VALUES;
      if (
        this.getProp('hoverEffect.activeGroup') ===
        HOVER_EFFECT_ACTIVE_GROUP_VALUES.BORDER
      ) {
        return true;
      }

      return false;
    },
  },
  methods: {
    handleChangeHoverEffectType(event) {
      this.setProp('hoverEffect.type', event);
      let hoverEffect = this.PROPS_CONFIG.hoverEffect;
      const TRANSITION_BY_GROUP = hoverEffect.group.TRANSITION_BY_GROUP;
      const GROUP_VALUES = hoverEffect.activeGroup.VALUES;
      let newActiveGroup = null;
      let oldActiveGroup = this.getProp('hoverEffect.activeGroup');
      _.each(GROUP_VALUES, (value, key) => {
        let groupElements = TRANSITION_BY_GROUP[GROUP_VALUES[key]];

        if (Array.isArray(groupElements) && groupElements.includes(event)) {
          newActiveGroup = GROUP_VALUES[key];
          this.setProp('hoverEffect.activeGroup', newActiveGroup);
        }
      });
      this.updateStyle(oldActiveGroup, newActiveGroup);
    },

    resetMenuItemSettings(oldHoverEffectGroup, newHoverEffectGroup) {
      let hoverEffect = this.PROPS_CONFIG.hoverEffect;
      const GROUP_VALUES = hoverEffect.activeGroup.VALUES;
      if (
        oldHoverEffectGroup === newHoverEffectGroup ||
        newHoverEffectGroup === GROUP_VALUES.NO_GROUP
      ) {
        return;
      }
      let resetOptions = {
        unset: true,
        state: 'hover',
        styledComponent: 'item',
      };
      let medias = ['desktop', 'tablet', 'mobile'];
      medias.forEach(media => {
        let mediaOptions = {
          media,
        };
        let options = _.merge({}, resetOptions, mediaOptions);
        this.setStyle('background', null, options);
        this.setStyle('border', null, options);
      });
    },

    updateStyle(oldHoverEffectGroup, newHoverEffectGroup) {
      let hoverEffect = this.PROPS_CONFIG.hoverEffect;
      const GROUP_VALUES = hoverEffect.activeGroup.VALUES;

      if (oldHoverEffectGroup === newHoverEffectGroup) {
        return;
      }

      if (newHoverEffectGroup === GROUP_VALUES.NO_GROUP) {
        this.exportBackgroundStyle();
        this.exportBorderStyle();
        return;
      }

      if (oldHoverEffectGroup === GROUP_VALUES.NO_GROUP) {
        this.importBorderStyle();
        this.importBackgroundStyle();
        this.resetMenuItemSettings(oldHoverEffectGroup, newHoverEffectGroup);
        return;
      }
    },

    importBorderStyle() {
      let getOptions = {
        media: 'desktop',
        styledComponent: 'item',
        state: 'hover',
      };
      let setOptions = {
        media: 'desktop',
        styledComponent: 'hover-effect-border',
        state: '',
      };

      let borderColor = this.getStyle('border.top.color', null, getOptions);
      if (borderColor) {
        this.setStyle('background.color', borderColor, setOptions);
      }
    },
    importBackgroundStyle() {
      let getStyleOptions = {
        media: 'desktop',
        styledComponent: 'item',
        state: 'hover',
      };
      let setStyleOptions = {
        media: 'desktop',
        styledComponent: 'hover-effect-background',
        state: '',
      };

      let backgroundType = this.getStyle(
        'background.type',
        null,
        getStyleOptions,
      );

      if (backgroundType === 'gradient') {
        let backgroundOptions = this.getStyle(
          'background',
          null,
          getStyleOptions,
        );
        this.setStyle('background', backgroundOptions, setStyleOptions);
      } else {
        let backgroundColor = this.getStyle(
          'background.color',
          null,
          getStyleOptions,
        );
        if (backgroundColor) {
          this.setStyle('background.color', backgroundColor, setStyleOptions);
        }
      }
    },
    exportBorderStyle() {
      let setOptions = {
        media: 'desktop',
        styledComponent: 'item',
        state: 'hover',
      };
      let getOptions = {
        media: 'desktop',
        styledComponent: 'hover-effect-border',
        state: '',
      };
      let borderColor = this.getStyle('background.color', null, getOptions);
      if (borderColor) {
        this.setStyle('border.top.color', borderColor, setOptions);
        this.setStyle('border.bottom.color', borderColor, setOptions);
        this.setStyle('border.left.color', borderColor, setOptions);
        this.setStyle('border.right.color', borderColor, setOptions);
      }
    },
    exportBackgroundStyle() {
      let setStyleOptions = {
        media: 'desktop',
        styledComponent: 'item',
        state: 'hover',
      };
      let getStyleOptions = {
        media: 'desktop',
        styledComponent: 'hover-effect-background',
        state: '',
      };

      let backgroundOptions = this.getStyle(
        'background',
        null,
        getStyleOptions,
      );

      this.setStyle('background', backgroundOptions, setStyleOptions);
    },
  },
};
</script>
