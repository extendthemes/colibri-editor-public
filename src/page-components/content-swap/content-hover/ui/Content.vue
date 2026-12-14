<template>
  <div>
    <vertical-align
      :value="getPropInMedia('verticalAlign')"
      label="Vertical position"
      @change="setPropInMedia('verticalAlign', $event)"/>

    <text-align-ui-wrapper
      :justify="false"
      :layout-config="{last: {controlSpacing: 'large'},useSeparator:true}"/>

    <sidebar-layout-control label-spacing="large">
      <label slot="label">Position</label>
      <select-control-old
        slot="labelRight"
        :value="getProp('position')"
        :items="contentSwapConfig.positionOption"
        @change="setProp('position',$event);setPosition(getProp('position'))"/>
    </sidebar-layout-control>
    <slider-with-unit
      :value="getStyle('height', {})"
      :min="contentSwapConfig.offsetProcentOptions.min"
      :max="contentSwapConfig.offsetProcentOptions.max"
      :step="contentSwapConfig.offsetProcentOptions.step"
      :unit-options="contentSwapConfig.procentUnits"
      :label="'Height'"
      value-can-be-empty
      @change="setStyleFromChild('height', $event);setPosition(getProp('position'))"/>
    <slider-with-unit
      :value="getStyle('width', {})"
      :min="contentSwapConfig.offsetProcentOptions.min"
      :max="contentSwapConfig.offsetProcentOptions.max"
      :step="contentSwapConfig.offsetProcentOptions.step"
      :unit-options="contentSwapConfig.procentUnits"
      :label="'Width'"

      value-can-be-empty
      @change="setStyleFromChild('width', $event);setPosition(getProp('position'))"/>
    <slider-with-unit
      :value="vSpace"
      :value-can-be-empty="true"
      :use-reset-button="true"
      :layout-config="{useSeparator: true}"
      control-spacing="none"
      label="Content elements vertical spacing"
      @change="setPropInMediaFromChild('vSpace', $event)"
      @reset="setPropInMediaFromChild('vSpace', '', {unset : true})"/>
    <link-control
      :value="getLocalProp('link')"
      :layout-config="{last: {controlSpacing: 'none'}, internal: {controlSpacing: 'medium'}}"
      @change="setPropFromChild('link', $event, {local : true})"/>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import InputWithDelay from '@/components/controls/InputWithDelay';
import BasePanelCustomModel from '@/page-components/common/BasePanelCustomModel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import contentSwapConfig from '@/page-components/content-swap';
import SelectControlOld from '@/components/controls/SelectOld';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import HorizontalAlign from '@/components/sidebar/panels/content/HorizontalAlign';
import _ from '@/common/utils/lodash';

export default {
  name: 'Content',
  components: {
    TextAlignUiWrapper,
    SidebarLayoutControl,
    InputWithDelay,
    SelectControlOld,
    SliderWithUnit,
    VerticalAlign,
    LinkControl,
    HorizontalAlign,
  },
  extends: BasePanelCustomModel,
  data() {
    return {
      contentSwapConfig,
    };
  },
  computed: {
    vSpace() {
      let vSpace = this.getPropInMedia('vSpace');
      return _.merge({}, this.getSiteGlobal('vSpace'), vSpace);
    },
  },
  methods: {
    setPosition(value) {
      let height = this.getStyle('height', {}).value;
      let width = this.getStyle('width', {}).value;
      let rHeight = 100 - height;
      let rWidth = 100 - width;
      let cHeight = rHeight / 2;
      let cWidth = rWidth / 2;
      switch (value) {
        case 'topLeft':
          this.setStyle(`top`, { value: 0, unit: '%' });
          this.setStyle(`left`, { value: 0, unit: '%' });
          break;
        case 'topCenter':
          this.setStyle(`top`, { value: 0, unit: '%' });
          this.setStyle(`left`, { value: cWidth, unit: '%' });
          break;
        case 'topRight':
          this.setStyle(`top`, { value: 0, unit: '%' });
          this.setStyle(`left`, { value: rWidth, unit: '%' });
          break;
        case 'centerLeft':
          this.setStyle(`top`, { value: cHeight, unit: '%' });
          this.setStyle(`left`, { value: 0, unit: '%' });
          break;
        case 'centerCenter':
          this.setStyle(`top`, { value: cHeight, unit: '%' });
          this.setStyle(`left`, { value: cWidth, unit: '%' });
          break;
        case 'centerRight':
          this.setStyle(`top`, { value: cHeight, unit: '%' });
          this.setStyle(`left`, { value: rWidth, unit: '%' });
          break;
        case 'bottomLeft':
          this.setStyle(`top`, { value: rHeight, unit: '%' });
          this.setStyle(`left`, { value: 0, unit: '%' });
          break;
        case 'bottomCenter':
          this.setStyle(`top`, { value: rHeight, unit: '%' });
          this.setStyle(`left`, { value: cWidth, unit: '%' });
          break;
        case 'bottomRight':
          this.setStyle(`top`, { value: rHeight, unit: '%' });
          this.setStyle(`left`, { value: rWidth, unit: '%' });
          break;
      }
    },
  },
};
</script>
