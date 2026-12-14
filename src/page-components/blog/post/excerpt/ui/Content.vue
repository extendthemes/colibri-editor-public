<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post summary properties"
      name="postSummaryProperties">

      <text-align-ui-wrapper
        :options="{styledComponent:'excerpt'}"/>

      <sidebar-layout-control label-spacing="none">
        <label slot="label">Excerpt length</label>
        <el-input
          slot="labelRight"
          :value="getLocalProp('maxLength')"
          type="input"
          @input="setLocalProp('maxLength',$event)"/>
      </sidebar-layout-control>
    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import productExcerptConfig from '../index';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'ProductExcerptContent',
  components: {
    SidebarLayoutControl,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      productExcerptConfig,
      activeName_: 'postSummaryProperties',
    };
  },
};
</script>
