<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post content properties"
      name="postContentProperties">
      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'none'}}"
        :options="{styledComponent:'content'}"/>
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
      activeName_: 'postContentProperties',
    };
  },
};
</script>
