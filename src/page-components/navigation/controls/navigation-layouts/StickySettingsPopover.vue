<template>
  <div>
    <sidebar-layout-control>
      <label slot="label">Show sticky nav</label>
      <select-control-old
        slot="labelRight"
        :value="getProp('stickyStartAt')"
        :items="propConfig.stickyStartAt.items"
        @change="setProp('stickyStartAt', $event)"/>
    </sidebar-layout-control>
    <sidebar-layout-control v-bind="stickyTypeLayoutConfig">
      <sticky-layout-types
        slot="control"
        :panels-data="panelsData"/>
    </sidebar-layout-control>
    <div v-if="startStickyAfterParent">
      <sidebar-layout-control>
        <label slot="label">Animation</label>
        <select-control-old
          slot="labelRight"
          :value="getProp('animation.name')"
          :items="propConfig.animation.name.items"
          @change="setProp('animation.name', $event)"/>
      </sidebar-layout-control>
      <slider-with-unit
        :layout-config="{last: {controlSpacing: 'none'}}"
        :unit-options="styleConfig.animation.duration.units"
        :slider-limit-by-unit="styleConfig.animation.duration.unitsSettings"
        :value="getStyle('animation.duration', '', {media: 'desktop', ancestor: ''})"
        label="Animation duration"
        @change="setStyleFromChild('animation.duration', $event,{media: 'desktop', ancestor: ''})"/>
    </div>
  </div>
</template>
<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControlOld from '@/components/controls/SelectOld';
import { CComponentNavigation } from '@/page-components/navigation/config';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import StickyLayoutTypes from '@/page-components/navigation/controls/navigation-layouts/StickyLayoutTypes';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';

export default {
  name: 'StickySettingsPopover',
  components: {
    StickyLayoutTypes,
    SliderWithUnit,
    SelectControlOld,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      propConfig: CComponentNavigation.props,
      styleConfig: CComponentNavigation.style,
    };
  },
  computed: {
    stickyTypeLayoutConfig() {
      let config = {};
      if (!this.startStickyAfterParent) {
        config = {
          controlSpacing: 'none',
        };
      } else {
        config = {
          controlSpacing: 'medium',
        };
      }

      return config;
    },
    startStickyAfterParent() {
      const stickyStartAt = this.getProp('stickyStartAt');
      const startAtValues = CComponentNavigation.props.stickyStartAt.values;
      switch (stickyStartAt) {
        case startAtValues.AFTER_HERO:
          return true;
        case startAtValues.IMMEDIATELY:
          return false;
        default:
          return false;
      }
    },
  },
};
</script>
