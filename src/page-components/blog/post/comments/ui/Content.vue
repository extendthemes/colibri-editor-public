<template>
  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      title="Post comments properties"
      name="postCommentsProperties">
      <sidebar-layout-control >>
        <label slot="label">No comments title</label>
        <el-input
          slot="control"
          :value="getLocalProp('noneTitle')"
          type="input"
          @input="setLocalProp('noneTitle',$event)"/>
      </sidebar-layout-control>
      <sidebar-layout-control >
        <label slot="label">One comments title</label>
        <el-input
          slot="control"
          :value="getLocalProp('oneTitle')"
          type="input"
          @input="setLocalProp('oneTitle',$event)"/>
      </sidebar-layout-control>
      <sidebar-layout-control>
        <label slot="label">Multiple comments title</label>
        <el-input
          slot="control"
          :value="getLocalProp('multipleTitle')"
          type="input"
          @input="setLocalProp('multipleTitle',$event)"/>
      </sidebar-layout-control>
      <sidebar-layout-control>
        <label slot="label">Disabled comments message</label>
        <el-input
          slot="control"
          :value="getLocalProp('disabledTitle')"
          type="input"
          @input="setLocalProp('disabledTitle',$event)"/>
      </sidebar-layout-control>
    </el-collapse-item>
  </el-collapse>
</template>
<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'PostCommentsContent',
  components: {
    SidebarLayoutControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'postCommentsProperties',
    };
  },
};
</script>
