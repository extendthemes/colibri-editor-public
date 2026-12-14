<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Link Group Properties"
      name="linkGroup">
      <group-section
        :group-model="model"
        type="link"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import GroupSection from '@/page-components/link/ui/GroupSection';
export default {
  name: 'LinkGroupContent',
  components: { GroupSection },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'linkGroup',
    };
  },
};
</script>
