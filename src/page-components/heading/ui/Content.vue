<template>
  <div>
    <el-collapse
      v-model="activeName"
      :accordion="true">
      <el-collapse-item
        title="Heading Properties"
        name="headingProperties">
        <sidebar-layout-control>
          <label slot="label">Heading type</label>
          <select-control
            slot="control"
            :value="getProp('headerType','')"
            :items="typography.headingOptions"
            @change="setProp('headerType', $event)"/>
        </sidebar-layout-control>
        <text-align-ui-wrapper/>
        <link-control
          :value="getLocalProp('link')"
          :layout-config="{controlSpacing: 'none'}"
          @change="setPropFromChild('link', $event, {local : true})"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import LinkControl from '@/components/sidebar/panels/content/LinkControl';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SelectControl from '@/components/controls/Select';
import Typography from '@/common/node-structure/styles/typography';
import TextAlignUiWrapper from '@/components/sidebar/panels/ui-wrappers/TextAlignUiWrapper';

export default {
  name: 'HeadingUi',
  components: {
    TextAlignUiWrapper,
    LinkControl,
    SidebarLayoutControl,
    SelectControl,
  },
  extends: ContentBasePanel,
  data() {
    return {
      typography: Typography,
      activeName_: 'headingProperties',
    };
  },
};
</script>

<style scoped>
</style>
