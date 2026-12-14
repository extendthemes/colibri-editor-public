<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">

      <el-collapse-item
        title="Text"
        name="text">
        <h-color-picker
          :value="typographyColor"
          label="Text color"
          @change="setStyleFromChild('typography.color', $event)"/>
        <typography
          :tag="styledComponentTag"
          :value="getStyle('typography', {})"
          :layout-config="{last: {labelSpacing: 'large'}}"
          type="heading"
          @change="setStyleFromChild('typography', $event)"/>
        <text-shadow
          :value="getStyle('textShadow', {})"
          @change="setStyleFromChild('textShadow', $event)"/>
      </el-collapse-item>
      <el-collapse-item
        title="Effects"
        name="effects">
        <sidebar-layout-control :label-spacing="labelSpacingStyle">
          <label slot="label">Effect Type</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('fancy.typeStyle')"
            :items="headingConfig.typeStyleOption"
            @change="handleChangeFancyType"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')==='rotating'"
          :use-separator="true"
          label-spacing="large">
          <label slot="label">Type animation</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('fancy.typeAnimation')"
            :items="headingConfig.typeAnimationOptions"
            @change="setProp('fancy.typeAnimation',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')==='highlighted'"
          :use-separator="true"
          label-spacing="large">
          <label slot="label">Type shape</label>
          <select-control-old
            slot="labelRight"
            :value="getProp('fancy.typeShape')"
            :items="headingConfig.typeHighlightedOptions"
            @change="setProp('fancy.typeShape',$event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')!=='none'"
          label-spacing="large">
          <label slot="label">Word</label>
          <el-input
            slot="labelRight"
            :value="getProp('fancy.fancyWord')"
            @change="setProp('fancy.fancyWord', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')==='rotating'">
          <label slot="label">Rotating words</label>
          <el-input
            slot="control"
            :value="getProp('fancy.fancyRotatingWords')"
            class="text-area-rotating-words"
            type="textarea"
            @change="setProp('fancy.fancyRotatingWords', $event.trim())"/>
        </sidebar-layout-control>
        <h-color-picker
          v-if="getProp('fancy.typeStyle')==='highlighted'"
          :value="getStyle('stroke.color','', {styledComponent: 'svgShape'})"
          label="Color"
          @change="setStyleFromChild('stroke.color', $event, {styledComponent: 'svgShape'})"/>
        <slider-with-unit
          v-if="getProp('fancy.typeStyle')==='highlighted'"
          :value="getStyle('stroke.width', {}, {styledComponent: 'svgShape'})"
          :min="headingConfig.offsetStrokeWidthOptions.min"
          :max="headingConfig.offsetStrokeWidthOptions.max"
          :step="headingConfig.offsetStrokeWidthOptions.step"
          :unit-options="headingConfig.dimensionsUnits"
          :label="'Width'"
          :show-slider="activeName === 'effects'"
          value-can-be-empty
          @change="setStyle('stroke.width', $event, {styledComponent: 'svgShape'})"/>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')==='highlighted'"
          label-spacing="large">
          <label slot="label">Bring to front</label>
          <el-switch
            slot="labelRight0"
            :value="getProp('fancy.bringToFront')"
            @change="setProp('fancy.bringToFront', $event)"/>
        </sidebar-layout-control>
        <sidebar-layout-control
          v-if="getProp('fancy.typeStyle')==='highlighted'"
          label-spacing="none">
          <label slot="label">Rounded edges</label>
          <el-switch
            slot="labelRight0"
            :value="getProp('fancy.useSmallHeader')"
            @change="setProp('fancy.useSmallHeader', $event);roundStroke($event)"/>
        </sidebar-layout-control>
        <slider-with-unit
          v-if="(getProp('fancy.typeStyle')==='rotating' && getProp('fancy.typeAnimation') !== 'type')"
          :value="getProp('fancy.animationDuration')"
          :min="headingConfig.animationDurationOptions.min"
          :max="headingConfig.animationDurationOptions.max"
          :step="headingConfig.animationDurationOptions.step"
          :unit-options="headingConfig.timeUnits"
          :layout-config="{last:{controlSpacing:'none'}}"
          label="Animation duration"
          @change="setPropFromChild('fancy.animationDuration',$event)"/>
        <template v-if="(getProp('fancy.typeStyle')==='rotating' && getProp('fancy.typeAnimation') === 'type')">
          <slider-with-unit
            :value="getProp('fancy.type.animationDuration.in')"
            :min="headingConfig.typeAnimationDurationOptions.min"
            :max="headingConfig.typeAnimationDurationOptions.max"
            :step="headingConfig.typeAnimationDurationOptions.step"
            :unit-options="headingConfig.timeUnits"
            label="Type speed"
            @change="setPropFromChild('fancy.type.animationDuration.in',$event)"/>
          <slider-with-unit
            :value="getProp('fancy.type.animationDuration.out')"
            :min="headingConfig.typeAnimationDurationOptions.min"
            :max="headingConfig.typeAnimationDurationOptions.max"
            :step="headingConfig.typeAnimationDurationOptions.step"
            :unit-options="headingConfig.timeUnits"
            :layout-config="{last:{controlSpacing:'none'}}"
            label="Back speed"
            @change="setPropFromChild('fancy.type.animationDuration.out',$event)"/>
        </template>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import BasicStyleBasePanel from '@/components/sidebar/panels/BasicStyleBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import HColorPicker from '@/components/controls/ColorPicker';
import Typography from '@/components/sidebar/panels/style/TypographyPopup';
import TextShadow from '@/components/sidebar/panels/style/TextShadow';
import SelectControlOld from '@/components/controls/SelectOld';
import headingConfig from '@/page-components/heading/index';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import InputWithDelay from '@/components/controls/InputWithDelay';
import { InheritableMixin } from '@/components/sidebar/panels/common/mixins/inheritable';
import _ from '@/common/utils/lodash';

export default {
  name: 'HeadingBasicStyleUi',
  components: {
    SidebarLayoutControl,
    HColorPicker,
    Typography,
    TextShadow,
    SelectControlOld,
    SliderWithUnit,
    InputWithDelay,
  },
  extends: BasicStyleBasePanel,
  mixins: [InheritableMixin],
  data() {
    return { headingConfig, activeName_: 'text' };
  },
  computed: {
    typographyColor() {
      let colorPath = `${this.styledComponentTag}.color`;
      let inheritedColor = _.get(this.inheritedStyle.typography, colorPath);
      return this.getStyle('typography.color', inheritedColor);
    },
    labelSpacingStyle() {
      if (this.getProp('fancy.typeStyle') === 'none') {
        return 'none';
      }
      return 'large';
    },
    styledComponentTag() {
      return 'h' + this.getProp('headerType');
    },
  },
  methods: {
    getContentText() {
      let htmlContent = this.getLocalProp('content');
      let span = document.implementation
        .createHTMLDocument('')
        .createElement('span');
      span.innerHTML = htmlContent;
      return span.innerText;
    },
    setFancyWord() {
      let text = this.getContentText();
      let words = text.split(/(\s+)/).filter(function(e) {
        return e.trim().length > 0;
      });
      let fancyWord = this.getProp('fancy.fancyWord');

      if (words.includes(fancyWord)) {
        return;
      }

      let lastWord = words[words.length - 1];
      this.setProp('fancy.fancyWord', lastWord);
    },
    handleChangeFancyType($event) {
      let currentType = this.getProp('fancy.typeStyle');
      if ($event !== 'none' && currentType === 'none') {
        this.setFancyWord();
      }

      this.setProp('fancy.typeStyle', $event);
    },
    roundStroke($event) {
      let options = {
        styledComponent: 'svgShape',
      };
      if ($event) {
        this.setStyle('stroke.linejoin', 'round', options);
        this.setStyle('stroke.linecap', 'round', options);
      } else {
        this.setStyle('stroke.linejoin', 'initial', options);
        this.setStyle('stroke.linecap', 'initial', options);
      }
    },
  },
};
</script>
<style scoped>
.text-area-rotating-words >>> .el-textarea__inner {
  min-height: 80px !important;
}
</style>
