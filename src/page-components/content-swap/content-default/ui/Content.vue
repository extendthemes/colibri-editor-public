<template>
  <div>
    <vertical-align
      :value="getPropInMedia('verticalAlign')"
      label="Vertical position"
      @change="setPropInMedia('verticalAlign', $event)"/>
    <text-align-ui-wrapper
      :justify="false"
      :layout-config="{last: {controlSpacing: 'large'},useSeparator:true}"/>
    <slider-with-unit
      :value="getStyle('minHeight', {})"
      :min="contentSwapConfig.offsetHeigthOptions.min"
      :max="contentSwapConfig.offsetHeigthOptions.max"
      :step="contentSwapConfig.offsetHeigthOptions.step"
      :unit-options="contentSwapConfig.dimensionsUnits"
      :label="'Height'"

      value-can-be-empty
      @change="setStyleFromChild('minHeight', $event)"/>
    <slider-with-unit
      :value="vSpace"
      :value-can-be-empty="true"
      :use-reset-button="true"
      :layout-config="{last:{controlSpacing: 'none'}}"
      label="Content elements vertical spacing"
      @change="setPropInMediaFromChild('vSpace', $event)"
      @reset="setPropInMediaFromChild('vSpace', '', {unset : true})"/>
  </div>
</template>

<script>
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import InputWithDelay from '@/components/controls/InputWithDelay';
import BasePanelCustomModel from '@/page-components/common/BasePanelCustomModel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import contentSwapConfig from '@/page-components/content-swap';
import VerticalAlign from '@/components/sidebar/panels/content/VerticalAlign';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import _ from '@/common/utils/lodash';

export default {
  name: 'Content',
  components: {
    TextAlignUiWrapper,
    SidebarLayoutControl,
    InputWithDelay,
    SliderWithUnit,
    VerticalAlign,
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
      let result = _.merge({}, this.getSiteGlobal('vSpace'), vSpace);
      return result;
    },
  },
};
</script>
