<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Icon Properties"
      name="iconProperties">
      <icon-properties :panels-data="panelsData"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import IconProperties from '@/page-components/icon/ui/content/IconProperties';

export default {
  name: 'IconUi',
  components: {
    IconProperties,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'iconProperties',
    };
  },
};
</script>

<style scoped>
</style>
