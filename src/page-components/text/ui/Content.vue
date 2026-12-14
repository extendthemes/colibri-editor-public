<template>
  <div>
    <el-collapse
      v-model="activeNames"
      :accordion="true">
      <el-collapse-item
        title="Text Properties"
        name="textProperties">
        <text-align-ui-wrapper />
        <sidebar-layout-control label-spacing="none">
          <label slot="label">Lead</label>
          <el-switch
            slot="labelRight"
            :value="isLead"
            @change="setProp('type', $event ? 'lead' : 'normal')"/>
        </sidebar-layout-control>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import { defaultValue } from '@/page-components/text/config';
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';

export default {
  name: 'TextUi',
  components: {
    SidebarLayoutControl,
    TextAlignUiWrapper,
  },
  extends: ContentBasePanel,
  data() {
    return {
      defaultValue,
      activeNames: 'textProperties',
    };
  },
  computed: {
    isLead() {
      return this.getProp('type') == 'lead';
    },
  },
};
</script>
