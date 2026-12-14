<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Heading settings"
        name="headingSettings">
        <partial-options type="header"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import PartialOptions from '@/components/sidebar/partials/PartialOptions';

export default {
  name: 'HeaderUi',
  components: {
    PartialOptions,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'headingSettings',
    };
  },
};
</script>

<style scoped>
</style>
