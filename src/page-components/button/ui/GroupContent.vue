<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item 
      title="Button Group Properties"
      name="buttonGroup">
      <group-section
        :group-model="model"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import GroupSection from '@/page-components/link/ui/GroupSection';

export default {
  name: 'ButtonGroupContent',
  components: { GroupSection },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'buttonGroup',
    };
  },
};
</script>

<style scoped>
</style>
