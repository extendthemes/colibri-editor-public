<template>
  <div>
    <el-collapse 
      v-model="activeName" 
      :accordion="true">
      <el-collapse-item
        title="Spacer Properties"
        name="spacerProperties">
        <slider-with-unit
          :value="getStyle('height')"
          :min="spacerConfig.offsetHeigthOptions.min"
          :max="spacerConfig.offsetHeigthOptions.max"
          :step="spacerConfig.offsetHeigthOptions.step"
          :unit-options="spacerConfig.dimensionsUnits"
          :label="'Height '"
          :show-slider="activeName==='spacerProperties'"
          :layout-config="{last:{controlSpacing: 'none'}}"
          value-can-be-empty
          @change="setStyleFromChild('height', $event, true)"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import spacerConfig from '../index';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SliderWithUnit from '@/components/controls/SliderWithUnit';

export default {
  name: 'SpacerContentUi',
  components: {
    SliderWithUnit,
  },
  extends: ContentBasePanel,
  data() {
    return {
      spacerConfig,
      activeName_: 'spacerProperties',
    };
  },
};
</script>
