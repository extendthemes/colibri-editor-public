<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Link style"
        name="linkStyle">
        <typography
          :value="getStyle('typography', {}, {styledComponent: ''})"
          :layout-config="{last: {labelSpacing: 'large'}}"
          @change="setStyleFromChild('typography', $event, {styledComponent: ''})"/>
        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: ''})"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event, {styledComponent: ''})"/>
        <h-color-picker
          :value="getStyle('typography.color','', {state:'hover'})"
          label="Hover text color"
          @change="setStyleFromChild('typography.color', $event, {state:'hover'})"/>
        <h-color-picker
          :value="getStyle('typography.color','', {styledComponent: '',state:'visited'})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          label="Visited text color"
          @change="setStyleFromChild('typography.color', $event, {styledComponent: '',state:'visited'})"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showIcon')"
        title="Icon style"
        name="iconStyle">
        <slider-with-unit
          :value="getStyle('width',{},{styledComponent: 'icon'})"
          :min="linkConfig.sizeIconOptions.min"
          :max="linkConfig.sizeIconOptions.max"
          :step="linkConfig.sizeIconOptions.step"
          :unit-options="linkConfig.dimensionsUnits"
          :label="'Icon size'"
          :show-slider="activeName === 'iconStyle'"
          value-can-be-empty
          @change="setStyleFromChild('width', $event,{styledComponent: 'icon'});setStyleFromChild('height', $event,{styledComponent: 'icon'})"/>
        <h-color-picker
          :value="getStyle('fill','', {styledComponent: 'icon'})"
          label="Icon color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon'})"/>
        <sidebar-layout-control label-spacing="large">
          <label slot="label">Icon position</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('iconPosition')"
            :items="linkConfig.positionIconOption"
            @change="setIconPosition($event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getIconSpace()"
          :min="linkConfig.spaceIconOptions.min"
          :max="linkConfig.spaceIconOptions.max"
          :step="linkConfig.spaceIconOptions.step"
          :unit-options="linkConfig.dimensionsUnits"
          :label="'Icon spacing'"
          :show-slider="activeName === 'iconStyle'"
          :layout-config="{last: {controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setIconSpace($event)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SelectControlOld from '@/components/controls/SelectOld';
import linkConfig from '../index';
import PropertyListMixin from '@/page-components/common/mixins/property-list';

export default {
  name: 'LinkBasicStyleUi',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
    SelectControlOld,
  },
  extends: BasicStyleBasePanel,
  mixins: [PropertyListMixin],
  data() {
    return {
      linkConfig,
      activeName_: 'linkStyle',
    };
  },
  methods: {
    setIconSpace($event) {
      let none = {
        value: 0,
        unit: 'px',
      };
      if (this.getProp('iconPosition') === 'after') {
        this.setStyleFromChild('margin.left', $event, {
          styledComponent: 'icon',
        });
        this.setStyleFromChild('margin.right', none, {
          styledComponent: 'icon',
        });
      } else {
        this.setStyleFromChild('margin.left', none, {
          styledComponent: 'icon',
        });
        this.setStyleFromChild('margin.right', $event, {
          styledComponent: 'icon',
        });
      }
    },
    getIconSpace() {
      if (this.getProp('iconPosition') === 'after') {
        return this.getStyle('margin.left', {}, { styledComponent: 'icon' });
      } else {
        return this.getStyle('margin.right', {}, { styledComponent: 'icon' });
      }
    },
    setIconPosition($event) {
      let marginLeft = this.getStyle(
        'margin.left',
        {},
        { styledComponent: 'icon' },
      );
      let marginRight = this.getStyle(
        'margin.right',
        {},
        { styledComponent: 'icon' },
      );
      let none = {
        value: 0,
        unit: 'px',
      };
      this.setProp('iconPosition', $event);
      if ($event === 'after') {
        this.setStyle('margin.right', none, {
          styledComponent: 'icon',
        });
        this.setStyle('margin.left', marginRight, {
          styledComponent: 'icon',
        });
      } else {
        this.setStyle('margin.right', marginLeft, {
          styledComponent: 'icon',
        });
        this.setStyle('margin.left', none, {
          styledComponent: 'icon',
        });
      }
    },
  },
};
</script>
<style scoped>
</style>
