<template>
  <div>
    <el-collapse
      :accordion="true"
      v-model="activeName">
      <el-collapse-item
        title="Copyright Text"
        name="searchProperties">
        <available-in-pro
          msgid="pro.copyright.msg"
          usource="copyright/content"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'CopyrightContentUi',
  components: {
    AvailableInPro,
  },
  extends: ContentBasePanel,
};
</script>

<style scoped>
</style>
