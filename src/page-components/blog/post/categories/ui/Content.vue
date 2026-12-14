<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post categories properties"
      name="postCategoriesProperties">
      <slider-with-unit
        :value="getStyle('margin.right',{},{styledComponent: 'categoriesLinks'})"
        :unit-options="productCategoriesConfig.dimensionsUnits"
        :min="productCategoriesConfig.spaceOptions.min"
        :max="productCategoriesConfig.spaceOptions.max"
        :step="productCategoriesConfig.spaceOptions.step"
        label="Space between links"
        @change="setStyleFromChild('margin.right', $event,{styledComponent: 'categoriesLinks'})"/>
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
import productCategoriesConfig from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SliderWithUnit from '@/components/controls/SliderWithUnit';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'ProductCategoriesContent',
  components: {
    SliderWithUnit,
    SidebarLayoutControl,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      productCategoriesConfig,
      activeName_: 'postCategoriesProperties',
    };
  },
};
</script>
