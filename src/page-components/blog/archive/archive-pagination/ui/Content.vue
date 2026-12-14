<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Archive pagination properties"
      name="archivePaginationProperties">
      <text-align-ui-wrapper
        :layout-config="{last:{controlSpacing:'none'}}"
        :options="{styledComponent:''}"/>
    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'ArchivePaginationContent',
  components: {
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'archivePaginationProperties',
    };
  },
};
</script>
