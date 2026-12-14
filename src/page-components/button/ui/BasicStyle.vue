<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <slot name="firstItem"/>
      <el-collapse-item
        title="Button style"
        name="buttonStyle">

        <color-gradient
          :value="getStyle('background', {})"
          label="Background"
          @change="setStyleFromChild('background', $event)"/>
        <color-gradient
          :value="getStyle('background', {},{state:'hover'})"
          :layout-config="{useSeparator:true}"
          label="Hover background"
          @change="setStyleFromChild('background', $event,{state:'hover'})"/>

        <template v-if="showTextProperties">
          <h-color-picker
            :value="getStyle('typography.color','')"
            label="Text color"
            @change="setStyleFromChild('typography.color', $event)"/>
          <h-color-picker
            :value="getStyle('typography.color','', {state:'hover'})"
            label="Hover text color"
            @change="setStyleFromChild('typography.color', $event, {state:'hover'})"/>
          <typography
            :value="getStyle('typography', {})"
            :layout-config="{last: {labelSpacing: 'large'},useSeparator:true}"
            @change="setStyleFromChild('typography', $event)"/>
        </template>
        <h-color-picker
          v-if="getStyle('border.top.style','')!==''"
          :value="getStyle('border.top.color','')"
          label="Border color"
          @change="setBorderColor($event,'')"/>
        <h-color-picker
          v-if="getStyle('border.top.style','')!==''"
          :value="getStyle('border.top.color','',{state:'hover'})"
          label="Border hover color"
          @change="setBorderColor($event,'hover')"/>
        <box-shadow
          :value="getStyle('boxShadow', {})"
          :layout-config="{last: {labelSpacing: 'none'}}"
          @change="setStyleFromChild('boxShadow', $event)"/>
        <available-in-pro msgid="pro.infobox.button" usource="button/style"/>
      </el-collapse-item>
      <el-collapse-item
        v-if="getProp('showIcon')"
        title="Icon style"
        name="iconStyle">
        <slider-with-unit
          :value="getStyle('size',{},{styledComponent: 'icon'})"
          :min="buttonConfig.sizeIconOptions.min"
          :max="buttonConfig.sizeIconOptions.max"
          :step="buttonConfig.sizeIconOptions.step"
          :unit-options="buttonConfig.dimensionsUnits"
          :label="'Icon size'"
          :show-slider="activeName === 'iconStyle'"
          value-can-be-empty
          @change="setStyleFromChild('size', $event,{styledComponent: 'icon'})"/>
        <h-color-picker
          :value="getStyle('fill','', {styledComponent: 'icon'})"
          label="Icon color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon'})"/>
        <h-color-picker
          :value="getStyle('fill','', {styledComponent: 'icon',state:'hover'})"
          label="Icon hover color"
          @change="setStyleFromChild('fill', $event, {styledComponent: 'icon',state:'hover'})"/>
        <sidebar-layout-control label-spacing="large">
          <label slot="label" >Icon position</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('iconPosition')"
            :items="buttonConfig.positionIconOption"
            @change="setIconPosition($event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          :value="getIconSpace()"
          :min="buttonConfig.spaceIconOptions.min"
          :max="buttonConfig.spaceIconOptions.max"
          :step="buttonConfig.spaceIconOptions.step"
          :unit-options="buttonConfig.dimensionsUnits"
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
import ColorGradient from '@/components/sidebar/panels/style/ColorGradient';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SelectControlOld from '@/components/controls/SelectOld';
import borderConfig from '@/common/node-structure/styles/border';
import buttonConfig from '@/page-components/button/config';
import BoxShadow from '@/components/sidebar/panels/style/BoxShadow';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'ButtonBasicStyleUi',
  components: {
    AvailableInPro,
    TextAlignUiWrapper,
    ColorGradient,
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    SliderWithUnit,
    SelectControlOld,
    BoxShadow,
  },
  extends: BasicStyleBasePanel,
  props: {
    initialActiveName: {
      type: String,
      default: 'buttonStyle',
    },
  },
  data() {
    return {
      defaultValue: buttonConfig.defaultValue,
      activeName_: 'buttonStyle',
    };
  },
  computed: {
    showTextProperties() {
      return !!this.getLocalProp('text');
    },
  },
  created() {
    this.buttonConfig = buttonConfig;
    this.borderConfig = borderConfig;
  },
  methods: {
    setIconSpace($event) {
      let none = {
        value: 0,
        unit: 'px',
      };
      if (this.getProp('iconPosition') === 'after') {
        this.setStyle('margin.left', $event, { styledComponent: 'icon' });
        this.setStyle('margin.right', none, { styledComponent: 'icon' });
      } else {
        this.setStyle('margin.left', none, { styledComponent: 'icon' });
        this.setStyle('margin.right', $event, { styledComponent: 'icon' });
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
        this.setStyle('margin.right', none, { styledComponent: 'icon' });
        this.setStyle('margin.left', marginRight, { styledComponent: 'icon' });
      } else {
        this.setStyle('margin.right', marginLeft, { styledComponent: 'icon' });
        this.setStyle('margin.left', none, { styledComponent: 'icon' });
      }
    },
    setBorder($event) {
      this.setStyle('border.top.width', $event);
      this.setStyle('border.left.width', $event);
      this.setStyle('border.right.width', $event);
      this.setStyle('border.bottom.width', $event);
    },
    setBorderStyle($event) {
      this.setStyle('border.top.style', $event);
      this.setStyle('border.left.style', $event);
      this.setStyle('border.right.style', $event);
      this.setStyle('border.bottom.style', $event);
    },
    setBorderColor($event, state) {
      this.setStyleFromChild('border.top.color', $event, { state });
      this.setStyleFromChild('border.left.color', $event, { state });
      this.setStyleFromChild('border.right.color', $event, { state });
      this.setStyleFromChild('border.bottom.color', $event, { state });
    },
    setBorderRadius($event) {
      this.setStyle('border.top.radius.right', $event);
      this.setStyle('border.top.radius.left', $event);
      this.setStyle('border.bottom.radius.right', $event);
      this.setStyle('border.bottom.radius.left', $event);
    },
  },
};
</script>
