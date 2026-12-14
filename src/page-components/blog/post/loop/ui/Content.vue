<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      name="spacingAndAlignment"
      title="Spacing and alignment">
      <post-spacing :panels-data="spacingPanelsData"/>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
import { ColumnSpacingForColumnMixin } from '@/page-components/column/ui/mixins/columns-spacing';
import ColumnSpacing from '@/page-components/row/components/ColumnSpacing';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import CustomModelPanelsData from '@/page-components/common/mixins/custom-model-panels-data';
import _ from '@/common/utils/lodash';
import PostSpacing from '@/page-components/blog/post/loop/ui/content/PostSpacing';
export default {
  name: 'Content',
  components: { PostSpacing, ColumnSpacing },
  extends: ContentBasePanel,
  mixins: [ColumnSpacingForColumnMixin, CustomModelPanelsData],
  data() {
    return {
      activeName_: 'spacingAndAlignment',
    };
  },
  computed: {
    spacingPanelsData() {
      let childId = _.get(this.model, 'slots.item[0].id');
      return this.getCustomModelPanelsData(childId);
    },
  },
};
</script>
