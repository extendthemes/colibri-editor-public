<template>


  <el-collapse
    :accordion="true"
    v-model="activeName">
    <el-collapse-item
      name="generalSettings"
      title="General settings">
      <sidebar-layout-control>
        <label slot="label">Use footer parallax</label>
        <el-switch
          slot="labelRight"
          :value="getProp('useFooterParallax')"
          @change="setProp('useFooterParallax', $event)"/>
      </sidebar-layout-control>

      <partial-options type="footer"/>
      <available-in-pro msgid="pro.footerCopyright" usource="footer/content" />
    </el-collapse-item>
  </el-collapse>


</template>

<script>
import ContentBasePanel from '@/components/sidebar/panels/ContentBasePanel';
import PartialOptions from '@/components/sidebar/partials/PartialOptions';
import Note from '@/page-components/spacer/control/Note';
import SidebarLayoutControl from '@/components/layout/SidebarLayoutControl';
import SidebarButton from '@/components/controls/SidebarButton';
import AvailableInPro from '@/components/controls/free/AvailableInPro';

export default {
  name: 'FooterUi',
  components: {
    PartialOptions,
    AvailableInPro,
    SidebarButton,
    SidebarLayoutControl,
    Note,
  },
  extends: ContentBasePanel,
  data() {
    return {
      activeName_: 'generalSettings',
    };
  },

  methods: {
  },
};
</script>

<style scoped>
</style>
