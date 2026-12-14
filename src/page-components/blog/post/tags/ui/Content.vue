<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post tags properties"
      name="postTagsProperties">
      <slider-with-unit
        :value="getStyle('margin.right',{},{styledComponent: 'tagsLinks'})"
        :unit-options="productTagsConfig.dimensionsUnits"
        :min="productTagsConfig.spaceOptions.min"
        :max="productTagsConfig.spaceOptions.max"
        :step="productTagsConfig.spaceOptions.step"
        label="Space between links"
        @change="setStyleFromChild('margin.right', $event,{styledComponent: 'tagsLinks'})"/>
      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'large'}}"
        :options="{styledComponent:''}"/>
      <sidebar-layout-control
        label-spacing="none">
        <label slot="label">Prefix</label>
        <el-input
          slot="labelRight"
          :value="getLocalProp('prefix')"
          type="input"
          @input="setLocalProp('prefix',$event)"/>
      </sidebar-layout-control>
    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import productTagsConfig from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'PostTagsContent',
  components: {
    SliderWithUnit,
    TextAlignUiWrapper,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      productTagsConfig,
      activeName_: 'postTagsProperties',
    };
  },
};
</script>
