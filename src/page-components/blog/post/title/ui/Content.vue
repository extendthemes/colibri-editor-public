<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post title properties"
      name="postTitleProperties">

      <sidebar-layout-control>
        <label slot="label">Heading type</label>
        <select-control
          slot="control"
          :value="getLocalProp('headingType','')"
          :items="productTitleConfig.headingOptions"
          @change="setLocalProp('headingType', $event)"/>
      </sidebar-layout-control>

      <text-align-ui-wrapper 
        :layout-config="{last:{controlSpacing:'none'}}" 
        :options="{styledComponent:''}"/>

    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import productTitleConfig from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'ProductTitleContent',
  components: {
    SidebarLayoutControl,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      productTitleConfig,
      activeName_: 'postTitleProperties',
    };
  },
};
</script>
