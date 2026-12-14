<template>
  <div class="color-palette-panel-container">
    <sidebar-layout-container top-spacing="extraLarge">
      <sidebar-layout-control :use-separator="true">
        <label slot="label">Current color scheme</label>
        <span
          slot="labelRight"
          class="sidebar-link-button color-palettes-pro-preview__add"
          aria-hidden="true"
          inert>ADD COLORS<advanced-pro-badge/></span>
        <color-palette
          slot="control"
          :use-color-picker="true"
          :palette="activeColorPallet"
          @change="updateThemeColor($event)"/>

        <label slot="control">Click the colors to customize them.</label>
        <span
          slot="control"
          class="color-palettes-pro-preview__more"
          role="button"
          tabindex="0"
          @click="openAddColorsUpgrade"
          @keydown.enter="openAddColorsUpgrade">{{ $t('pro.more.segment') }}</span>
      </sidebar-layout-control>

      <sidebar-layout-control label-spacing="extraLarge">
        <label slot="label">More schemes</label>
      </sidebar-layout-control>
      <div
        v-for="(colorPalette, index) in colorPalettes"
        :key="index"
        :class="['color-palette-item-container']"
        @click="handleChangeActiveColorPalette(colorPalette,$event)">
        <div :class="[proItemOnFreeClass(colorPalette), 'color-palette-item-inner', 'right']">
          <sidebar-layout-control>
            <label slot="label">{{ colorPalette.label }}</label>
            <color-palette
              slot="control"
              :palette="colorPalette.colors"
              :disabled="true"/>
          </sidebar-layout-control>
        </div>
      </div>
    </sidebar-layout-container>

  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarLayoutContainer from '@/components/layout/SidebarLayoutContainer';
import ColorPalette from '../color-palettes/ColorPalette';
import LinkButton from '@/components/controls/LinkButton';
import { ColorPalettesPanel } from '@/components/sidebar/panels/color-pallets/color-pallets';
import { THEME_COLORS_ARRAY, THEME_COLOR_PALETTES } from '@/store/constants';
import InfoBox from '@/components/ui/InfoBox';
import ColibriProBadge from '@/components/controls/ColibriProBadge';
import { ProMixin } from '@/common/mixins/pro-mixin';
import AdvancedProBadge from '@/components/sidebar/panels/AdvancedProBadge';

export default {
  name: 'ColorPalletsPanel',
  components: {
    ColibriProBadge,
    InfoBox,
    SidebarLayoutContainer,
    SidebarLayoutControl,
    ColorPalette,
    LinkButton,
    AdvancedProBadge,
  },
  mixins: [ColorPalettesPanel, ProMixin],
  data() {
    return {
    };
  },
  computed: {
    activeColorPallet() {
      return this.$store.getters[`site/${THEME_COLORS_ARRAY}`];
    },
    colorPalettes() {
      let colorPalettes = this.$store.getters[`site/${THEME_COLOR_PALETTES}`];
      return colorPalettes.map((colorPalette, index) => {
        let extra = {};


        return {
          ...colorPalette,
          ...extra,
          colors: colorPalette.colors.map((color, index) => {
            return {
              id: index,
              value: color,
            };
          }),
        };
      });
    },
  },
};
</script>
<style scoped>
.color-palette-panel-container {
  margin-top: 15px;
  background-color: white;
}

.color-palette-item-container {
  margin-left: -20px;
  margin-right: -20px;
}

.color-palette-item-inner {
  padding-left: 20px;
  padding-right: 20px;
}

.color-palette-item-inner:hover {
  background-color: #eee;
  cursor: pointer;
}

.color-palettes-pro-preview__add {
  pointer-events: none;
  user-select: none;
  cursor: default;
  text-decoration: none;
}

.color-palettes-pro-preview__more {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 500;
  color: #1989fa;
  cursor: pointer;
}

.color-palettes-pro-preview__more:hover {
  text-decoration: underline;
}
</style>
