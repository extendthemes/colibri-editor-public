<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Options"
      name="options">
      <down-arrow-options :panels-data="getCustomModelPanelsData(scrollToContainerModelId)"/>
    </el-collapse-item>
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
import DownArrowOptions from '@/page-components/scroll-to/sub-components/down-arrow/ui/content/DownArrowOptions';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';
import _ from '@/common/utils/lodash';
export default {
  name: 'Content',
  components: {
    DownArrowOptions,
    IconProperties,
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  mixins: [CustomModelPanelsData],
  data() {
    return {
      activeName_: 'options',
    };
  },
  computed: {
    scrollToContainerModelId() {
      return _.get(this.model, 'parentId');
    },
  },
};
</script>

<style scoped>
</style>
